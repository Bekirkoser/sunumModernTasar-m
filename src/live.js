/* ───────── Supabase bağlantısı ───────── */
const CFG=window.PRESENTATION_CONFIG||{};
const TRERR=[
  [/anonymous sign-ins are disabled|anonymous_provider_disabled/i,'Anonim giriş Supabase projesinde kapalı. Sunucu bu ayarı açmalı.'],
  [/rate limit|too many requests/i,'Aynı ağdan çok sayıda giriş oldu. Biraz sonra tekrar dene ya da mobil veriye geç.'],
  [/invalid login credentials/i,'E-posta veya şifre hatalı.'],
  [/email not confirmed/i,'Bu hesabın e-postası henüz onaylanmamış.'],
  [/permanent account/i,'Oda açmak için kalıcı bir sunucu hesabı gerekir.'],
  [/session not available/i,'Bu oda bulunamadı veya süresi doldu.'],
  [/session is full/i,'Oda dolu (100 kişi).'],
  [/session ended/i,'Oturum sona erdi.'],
  [/already started/i,'Sunum zaten başladı.'],
  [/already answered/i,'Bu soruya zaten cevap verdin.'],
  [/activity is closed/i,'Bu etkinlik kapandı, cevap alınmadı.'],
  [/close the activity first/i,'Önce açık etkinliği kapat.'],
  [/start the presentation first/i,'Önce sunumu başlat.'],
  [/use a short word/i,'En fazla 40 karakterlik bir kelime ya da kısa ifade yaz.'],
  [/invalid answer|invalid option/i,'Cevap geçersiz.'],
  [/presenter only/i,'Bu işlem yalnızca sunucuya açık.'],
  [/authentication required|jwt|permission denied/i,'Oturum doğrulanamadı. Sayfayı yenile.'],
  [/check constraint|not-null/i,'İsim 1–40 karakter olmalı.'],
  [/fetch|network|abort|timeout|load failed/i,'Bağlantı kurulamadı. İnternetini kontrol et.']];
const trErr=e=>{const m=String(e?.message||e||'');return TRERR.find(([r])=>r.test(m))?.[1]||'İşlem tamamlanamadı: '+m};
const isNet=e=>/fetch|network|abort|timeout|load failed/i.test(String(e?.message||e));
const isGone=e=>/session not available/i.test(String(e?.message||e));
function makeClient(role){
  if(!window.supabase||!CFG.url)throw Error('Bağlantı dosyaları yüklenemedi (fetch).');
  return supabase.createClient(CFG.url,CFG.publishableKey,{auth:{storageKey:'yzt-auth-'+role,persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
}

/* Link: RPC + Realtime + yoklama. Olaylar birleştirilir; aynı anda tek state isteği çalışır. */
class Link{
  constructor(sb,id,{gap,onState,onStatus,onGone}){
    Object.assign(this,{sb,id,gap,onState,onStatus,onGone});
    this.rt=false;this.ok=null;this.last=0;this.t=0;this.stopped=false;
    this.vis=()=>{if(!document.hidden)this.poke(true)};this.net=()=>this.poke(true);this.off=()=>this.mark(false);
    document.addEventListener('visibilitychange',this.vis);addEventListener('online',this.net);addEventListener('offline',this.off);
  }
  async rpc(action,payload={}){
    const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);
    try{
      const{data,error}=await this.sb.rpc('presentation_api',{p_action:action,p_payload:{session_id:this.id,...payload}}).abortSignal(c.signal);
      if(error)throw Error(error.message||'network');
      this.mark(true);return data;
    }catch(e){if(isNet(e))this.mark(false);else this.mark(true);throw e}
    finally{clearTimeout(t)}
  }
  mark(ok){if(this.ok!==ok){this.ok=ok;this.onStatus?.(ok,this.rt)}}
  accept(s){
    if(!s?.server_time||this.stopped)return;
    const t=Date.parse(s.server_time);if(this.st&&t<this.st)return;
    this.st=t;srvOffset=t-Date.now();clearTimeout(this.exp);
    const a=s.activity;
    if(a?.status==='open'&&a.closes_at)this.exp=setTimeout(()=>this.poke(true),Math.max(50,Date.parse(a.closes_at)-t+250+Math.random()*400));
    this.onState(s);
  }
  /* İlk olay hemen, ardışık olaylar en az gap ms arayla işlenir. */
  poke(now){
    if(this.stopped)return;
    if(this.t){if(!now)return;clearTimeout(this.t)}
    const wait=now?0:Math.max(Math.random()*this.gap*.15,this.last+this.gap-Date.now());
    this.t=setTimeout(async()=>{
      this.t=0;if(this.busy){this.again=true;return}
      this.busy=true;this.last=Date.now();
      try{this.accept(await this.rpc('state'))}catch(e){if(isGone(e)&&!this.stopped)this.onGone?.(e)}
      finally{this.busy=false;if(this.again){this.again=false;this.poke()}}
    },wait);
  }
  start(){
    this.listen();
    const loop=()=>{if(this.stopped)return;this.poke();this.loopT=setTimeout(loop,(this.rt&&this.ok!==false?8000:2500)+Math.random()*500)};
    loop();
  }
  listen(){
    this.ch=this.sb.channel('oda-'+this.id)
      .on('postgres_changes',{event:'UPDATE',schema:'public',table:'presentation_signals',filter:'session_id=eq.'+this.id},()=>this.poke())
      .subscribe(s=>{const was=this.rt;this.rt=s==='SUBSCRIBED';if(this.rt&&!was)this.poke();if(was!==this.rt)this.onStatus?.(this.ok!==false,this.rt)});
  }
  stop(){
    this.stopped=true;clearTimeout(this.t);clearTimeout(this.loopT);clearTimeout(this.exp);
    document.removeEventListener('visibilitychange',this.vis);removeEventListener('online',this.net);removeEventListener('offline',this.off);
    if(this.ch)this.sb.removeChannel(this.ch);
  }
}
const actOf=s=>s.activity?{...s.activity,slide:s.slide_index,results:s.results||null}:null;
const defOf=(slide,prompt)=>SLIDES[slide]?.polls?.find(p=>p.q===prompt);
function page(cls,...kids){document.body.className=cls;$('#app').replaceChildren(...kids)}
const brand=()=>el('div',{class:'brand'},el('b',{text:'Yapay Zekâ ve Tasarım'}),el('span',{text:'Yıldız Teknik Üniversitesi, İletişim Tasarımı'}));

/* ───────── Giriş sayfası ───────── */
function landing(){
  const art=el('div',{class:'lart'});gridArt(art,{n:8,animate:true,joined:11});
  const code=el('input',{id:'code',maxlength:10,autocomplete:'off',autocapitalize:'characters',spellcheck:'false',placeholder:'Oda kodu'});
  page('landing',el('main',{},
    el('div',{class:'lc'},
      el('p',{class:'lu',text:'Yıldız Teknik Üniversitesi, İletişim Tasarımı'}),
      el('h1',{text:'Yapay Zekâ ve Tasarım'}),
      el('form',{class:'row',onsubmit:e=>{e.preventDefault();const c=code.value.trim().toUpperCase();if(c)location.search='?room='+encodeURIComponent(c)}},
        el('label',{for:'code',text:'Derse katıl'}),code,el('button',{class:'btn',text:'Katıl'})),
      el('nav',{},el('a',{href:'?mode=sunucu',text:'Sunucu girişi'}),el('a',{href:'?mode=izle',text:'Slaytları bağlantısız izle'}),el('a',{href:'?mode=demo',text:'Örnek veriyle demo'}))),
    art));
}

/* ───────── Katılımcı ───────── */
const Aud={
  async init(room){
    this.room=room;this.saved=store.get('oda:'+room);
    page('aud',el('main',{class:'phone'},el('div',{class:'pbar'},el('b',{text:'Yapay Zekâ ve Tasarım'}),el('span',{id:'pst',class:'pst',role:'status'})),el('div',{id:'pv'})));
    try{this.sb=makeClient('katilimci');const{data}=await this.sb.auth.getSession();if(data.session&&this.saved?.sid)return this.go(this.saved.sid)}
    catch(e){this.warn=trErr(e)}
    this.form();
  },
  status(ok){const p=$('#pst');if(!p)return;p.textContent=ok===false?'Bağlantı yok, yeniden deneniyor':'Bağlı';p.className='pst '+(ok===false?'bad':'ok')},
  form(msg){
    const inp=el('input',{id:'nm',maxlength:40,required:true,autocomplete:'nickname',value:this.saved?.name||'',placeholder:'Örneğin: Deniz'}),
      err=el('p',{class:'err',role:'alert',text:msg||this.warn||''}),b=el('button',{class:'btn big',text:'Odaya katıl'});
    const submit=async e=>{
      e.preventDefault();const name=inp.value.normalize('NFC').trim().replace(/\s+/g,' ');if(!name)return;
      b.disabled=true;b.textContent='Katılıyorsun…';err.textContent='';
      try{
        this.sb??=makeClient('katilimci');
        const{data}=await this.sb.auth.getSession();
        if(!data.session){const{error}=await this.sb.auth.signInAnonymously();if(error)throw error}
        const{data:j,error}=await this.sb.rpc('presentation_api',{p_action:'join',p_payload:{join_code:this.room,display_name:name}});
        if(error)throw error;
        this.saved={sid:j.session_id,name};store.set('oda:'+this.room,this.saved);this.go(j.session_id);
      }catch(x){err.textContent=trErr(x);b.disabled=false;b.textContent='Odaya katıl'}
    };
    $('#pv').className='';
    $('#pv').replaceChildren(el('form',{class:'join',onsubmit:submit},
      el('p',{class:'kod',text:'Oda '+this.room}),el('h1',{text:'Adın ne görünsün?'}),el('label',{for:'nm',text:'İsim ya da takma ad'}),inp,
      el('p',{class:'hint',text:'Gerçek adını yazmak zorunda değilsin. Kelime bulutunda yazdığın kelime bu adla birlikte sınıf ekranında görünür. Oylamalarda seçimin ekrana yansımaz; yalnızca sunucu, ders kaydında görebilir.'}),err,b));
  },
  go(sid){
    this.key='';$('#pv').replaceChildren(el('div',{class:'wait'},el('h1',{text:'Bağlanıyor…'})));this.link?.stop();
    this.link=new Link(this.sb,sid,{gap:1500,onState:s=>this.state(s),onStatus:o=>this.status(o),
      onGone:e=>{this.link.stop();store.del('oda:'+this.room);this.saved={name:this.saved?.name};this.form(trErr(e))}});
    this.link.start();
  },
  state(s){this.s=s;const a=s.activity,key=[s.phase,s.slide_index,a?.id,a?.status,a?.answered].join('|');if(key!==this.key){this.key=key;this.draw(s)}},
  mine(id,v){if(v!==undefined)store.set('cevap:'+id,v);return store.get('cevap:'+id)},
  draw(s){
    const v=$('#pv'),a=s.activity,S=SLIDES[s.slide_index]||SLIDES[0];$('dialog')?.remove();
    v.style.setProperty('--sec',S.color||COLORS[0]);scrollTo(0,0);
    if(s.phase==='ended')return v.replaceChildren(el('div',{class:'wait'},el('h1',{text:'Teşekkürler.'}),el('p',{text:'Oturum sona erdi. Cevapların sınıfın araştırmasına katıldı.'})));
    if(s.phase==='lobby')return v.replaceChildren(el('div',{class:'wait'},el('p',{class:'kod',text:this.saved?.name||''}),el('h1',{text:'Odadasın.'}),el('p',{text:'Sunum başladığında bu ekran kendiliğinden değişecek. Telefonunu açık tut.'})));
    if(a?.kind==='poll')return this.poll(v,s,a,S);
    if(a?.kind==='word_cloud')return this.cloud(v,s,a);
    v.replaceChildren(this.card(S,S.kind&&S.kind!=='final'?'Etkinlik birazdan açılacak.':''));
  },
  card(S,note){
    const m=S.m||{},im=m.img&&IMG[m.img];
    return el('article',{class:'mcard'},el('div',{class:'mtop'}),im?el('img',{src:im.src,alt:im.alt}):null,el('h1',{text:m.t||S.title}),m.p?el('p',{text:m.p}):null,note?el('p',{class:'note',text:note}):null,im?.credit?el('small',{text:im.credit}):null);
  },
  zoom(im){const d=el('dialog',{class:'zoom'},el('img',{src:im.src,alt:im.alt}),el('button',{class:'btn',onclick:()=>d.close(),text:'Kapat'}));d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal()},
  poll(v,s,a,S){
    const my=this.mine(a.id),open=a.status==='open'&&!a.answered,res=a.status==='revealed'?s.results||[]:null,def=defOf(s.slide_index,a.prompt),truth=res&&def?.truth;
    let pick=null;const go=el('button',{class:'btn big',disabled:true,text:'Bir seçenek seç'});
    const opts=el('div',{class:'mopts n'+a.options.length,role:'radiogroup','aria-label':a.prompt});
    a.options.forEach((o,i)=>{
      const im=IMG[S.imgs?.[i]],t=res?sumv(res):0,c=res?cnt(res,o):0;
      const choose=()=>{pick=o;$$('.mopt',opts).forEach(x=>{const on=x===b;x.classList.toggle('sel',on);x.setAttribute('aria-checked',on)});go.disabled=false;go.textContent=`Oyum ${o}, gönder`};
      const b=el(open?'button':'div',{class:'mopt'+(my===o&&!open?' mine':''),type:open?'button':null,role:open?'radio':null,'aria-checked':open?'false':null,'aria-label':'Seçenek '+o,onclick:open?choose:()=>im&&this.zoom(im)},
        im?el('img',{src:im.src,alt:im.alt}):null,el('span',{class:'ml',text:o}));
      b.style.setProperty('--c',COLORS[i]);
      const w=el('div',{class:'mw'},b,open&&im?el('button',{class:'zb',type:'button','aria-label':o+' görselini büyüt',onclick:()=>this.zoom(im),text:'Büyüt'}):null);
      if(res){const r=el('div',{class:'mr'},el('i'),el('b',{text:'%'+shares(a.options,res)[o]}));r.style.setProperty('--c',COLORS[i]);r.style.setProperty('--v',t?c/t:0);w.append(r)}
      if(truth&&S.truths)w.append(el('p',{class:'mt'},el('b',{text:S.truths[i].t}),' '+S.truths[i].d));
      opts.append(w);
    });
    go.onclick=async()=>{
      if(!pick)return;const all=$$('.mopt',opts);go.disabled=true;go.textContent='Gönderiliyor…';all.forEach(x=>x.disabled=true);
      try{const d=await this.link.rpc('answer',{activity_id:a.id,value:pick});this.mine(a.id,pick);this.link.accept(d)}
      catch(e){toast(trErr(e),true);all.forEach(x=>x.disabled=false);go.disabled=false;go.textContent=`Oyum ${pick}, gönder`;this.link.poke(true)}
    };
    const line=open?null:a.status==='open'?`Oyun kaydedildi${my?': '+my:''}. Sonuç, sunucu açıklayınca burada görünecek.`:a.status==='closed'?'Oylama kapandı. Sonuç birazdan açıklanacak.':`${sumv(res)} oy kullanıldı.${my?` Senin oyun: ${my}.`:''}`;
    v.replaceChildren(...[el('div',{class:'mtop'}),el('div',{class:'mq'},el('h1',{text:a.prompt}),a.status==='open'&&a.closes_at?el('b',{class:'tick','data-until':a.closes_at}):null),line?el('p',{class:'note',role:'status',text:line}):null,opts,open?el('div',{class:'stick'},go):null].filter(Boolean));
  },
  cloud(v,s,a){
    const my=this.mine(a.id);
    if(a.status==='open'&&!a.answered){
      const i=el('input',{id:'w',maxlength:40,required:true,autocomplete:'off',enterkeyhint:'send',placeholder:'Tek kelime ya da kısa ifade'}),b=el('button',{class:'btn big',text:'Gönder'}),err=el('p',{class:'err',role:'alert'});
      const submit=async e=>{e.preventDefault();const w=trLower(i.value);if(!w)return;b.disabled=true;err.textContent='';
        try{const d=await this.link.rpc('answer',{activity_id:a.id,value:w});this.mine(a.id,w);this.link.accept(d)}catch(x){err.textContent=trErr(x);b.disabled=false;this.link.poke(true)}};
      return v.replaceChildren(el('div',{class:'mtop'}),el('form',{class:'join',onsubmit:submit},
        el('div',{class:'mq'},el('h1',{text:a.prompt}),a.closes_at?el('b',{class:'tick','data-until':a.closes_at}):null),el('label',{for:'w',text:'Cevabın'}),i,
        el('p',{class:'hint'},'Kelimen sınıf ekranında ',el('b',{text:this.saved?.name||'adınla'}),' adıyla birlikte görünecek. Tek cevap hakkın var.'),err,b));
    }
    const res=a.status==='revealed'?s.results||[]:[];
    v.replaceChildren(el('div',{class:'mtop'}),el('div',{class:'wait'},my?el('p',{class:'myw',text:trTitle(my)}):null,el('h1',{text:a.answered?'Kelimen gönderildi.':'Etkinlik kapandı.'}),
      el('p',{text:res.length?'Sınıfın kelimeleri:':a.answered?'Şimdi sınıf ekranına bak.':'Bu soru için artık cevap alınmıyor.'}),
      res.length?el('ul',{class:'mwords'},res.map(r=>el('li',{},trTitle(r.value),r.count>1?el('b',{text:' ×'+r.count}):null))):null));
  }
};

/* ───────── Sunucu ───────── */
/* Aynı origin dışına mesaj gitmez. file:// altında origin "null" olduğundan yalnızca yerel prova için gevşetilir. */
const ORG=location.protocol==='file:'?'*':location.origin;
const sameOrigin=e=>location.protocol==='file:'||e.origin===location.origin;
const planEnd=i=>SLIDES.slice(0,Math.min(i+1,MAIN)).reduce((a,s)=>a+(s.sec||0),0);
const Host={
  i:0,st:null,rows:[],hidden:new Set(),mirror:true,busy:false,wins:new Set(),
  async init(){
    try{
      this.sb=makeClient('sunucu');const{data}=await this.sb.auth.getSession();
      if(!data.session||data.session.user.is_anonymous)return this.login();
      const sv=store.get('host');if(sv?.sid)return this.enter(sv);this.lobby();
    }catch(e){this.login(trErr(e))}
  },
  login(msg){
    const m=el('input',{id:'em',type:'email',autocomplete:'username',required:true}),p=el('input',{id:'pw',type:'password',autocomplete:'current-password',required:true}),err=el('p',{class:'err',role:'alert',text:msg||''}),b=el('button',{class:'btn big',text:'Giriş yap'});
    const submit=async e=>{e.preventDefault();b.disabled=true;err.textContent='';
      try{this.sb??=makeClient('sunucu');const{error}=await this.sb.auth.signInWithPassword({email:m.value.trim(),password:p.value});if(error)throw error;p.value='';await this.init()}
      catch(x){err.textContent=trErr(x);b.disabled=false}};
    page('gate',el('main',{},brand(),el('form',{class:'form',onsubmit:submit},el('h1',{text:'Sunucu girişi'}),el('label',{for:'em',text:'E-posta'}),m,el('label',{for:'pw',text:'Şifre'}),p,err,b,
      el('p',{class:'hint',text:'Hesap, Supabase panelinde Authentication → Users bölümünden oluşturulur. Şifren bu sayfada saklanmaz.'})),el('a',{class:'lnk',href:'?mode=izle',text:'Slaytları bağlantısız izle'})));
  },
  lobby(msg){
    const err=el('p',{class:'err',role:'alert',text:msg||''}),b=el('button',{class:'btn big',text:'Yeni oda oluştur'});
    b.onclick=async()=>{b.disabled=true;
      try{const{data,error}=await this.sb.rpc('presentation_api',{p_action:'create',p_payload:{title:'Yapay Zekâ ve Tasarım',presentation_key:'yapay-zeka-ve-tasarim'}});if(error)throw error;const sv={sid:data.session_id,code:data.join_code};store.set('host',sv);this.enter(sv)}
      catch(e){err.textContent=trErr(e);b.disabled=false}};
    page('gate',el('main',{},brand(),el('div',{class:'form'},el('h1',{text:'Ders için oda aç'}),el('p',{text:'Oda açılınca katılım QR kodu hazırlanır. Oda 12 saat açık kalır ve en fazla 100 kişi alır.'}),
      isPublic()?null:el('p',{class:'warnbox',text:'Bu sayfa herkese açık bir HTTPS adresinde değil. Telefonlar QR koduyla buraya ulaşamaz; canlı derste yayınlanan adresi kullan.'}),err,b),
      el('button',{class:'lnk',text:'Sunucu hesabından çık',onclick:async()=>{await this.sb.auth.signOut({scope:'local'});this.login()}})));
  },
  enter(sv){
    this.sid=sv.sid;this.code=sv.code;const l=store.get('yerel:'+sv.sid,{});
    this.hidden=new Set(l.hidden||[]);this.mirror=l.mirror!==false;this.shown=l.shown||[];this.t0=l.t0||0;this.ret=l.ret??null;this.rows=[];this.st=null;this.xk='';this.nk=null;this.mi=null;
    this.ui();
    this.link=new Link(this.sb,sv.sid,{gap:450,onState:s=>this.state(s),onStatus:(o,r)=>this.conn(o,r),onGone:e=>{this.leave();this.lobby(trErr(e))}});
    this.link.start();
  },
  keep(){store.set('yerel:'+this.sid,{hidden:[...this.hidden],mirror:this.mirror,shown:this.shown,t0:this.t0,ret:this.ret})},
  leave(){this.link?.stop();store.del('host');store.del('yerel:'+this.sid);this.wins.forEach(w=>{try{w.postMessage({yzt:'bye'},ORG)}catch{}})},
  conn(ok,rt){const c=$('#hconn');if(c){c.textContent=ok===false?'Bağlantı koptu, yeniden deneniyor':rt?'Canlı bağlı':'Bağlı (yedek yoklama)';c.className='conn '+(ok===false?'bad':rt?'ok':'mid')}},
  ui(){
    const b=(t,f,c='btn ghost',x={})=>el('button',{class:c,type:'button',onclick:f,text:t,...x});
    page('host',
      el('header',{},el('b',{class:'hcode',id:'hcode'}),el('span',{id:'hcount',class:'hcount'}),el('span',{id:'hconn',class:'conn',role:'status',text:'Bağlanıyor…'}),el('div',{class:'clock',id:'hclock'}),
        b('Projektörü aç',()=>this.openStage(),'btn'),b('QR ve katılım',()=>this.panel('qr')),b('Slaytlar',()=>this.panel('all')),b('Oturum',()=>this.panel('end'))),
      el('main',{},
        el('section',{class:'hleft'},el('div',{class:'hprev',id:'hprev'}),
          el('div',{class:'hnav'},b('← Geri',()=>this.move(-1),'btn ghost',{id:'hback'}),el('span',{id:'hpos'}),b('İleri →',()=>this.move(1),'btn',{id:'hnext'})),
          el('div',{class:'hnextrow'},el('div',{class:'hmini',id:'hmini'}),el('div',{},el('p',{id:'hnx'}),el('p',{class:'keys',text:'← → slayt · O etkinlik adımı · P projektör · S slaytlar'})))),
        el('section',{class:'hright'},el('div',{id:'hact'}),el('div',{id:'hmod'}),el('div',{id:'hnotes'}))));
    this.prev=new Stage($('#hprev'));this.mini=new Stage($('#hmini'));clearInterval(this.ct);this.ct=setInterval(()=>this.tick(),500);
  },
  tick(){
    const c=$('#hclock');if(!c)return clearInterval(this.ct);
    if(!this.t0||this.st?.phase==='lobby'){c.textContent='00:00 / 20:00';return}
    const e=(srvNow()-this.t0)/1000,plan=planEnd(this.i);
    c.textContent=clock(e)+' / 20:00';c.className='clock'+(e>1200?' over':e-plan>45?' late':'');c.title='Bu slaydın planlanan bitişi '+clock(plan);
  },
  state(s){
    const first=!this.st;this.st=s;this.code=s.join_code||this.code;this.i=SLIDES[s.slide_index]?s.slide_index:0;const a=s.activity;
    if(a?.status==='revealed'&&a.kind==='poll'&&!this.shown.includes(a.id)){this.shown.push(a.id);this.keep()}
    if(s.phase==='presenting'&&!this.t0){this.t0=srvNow();this.keep()}
    const S=SLIDES[this.i],k=[a?.id,a?.status,a?.response_count,this.i].join();
    if(k!==this.xk&&(first||a?.kind==='word_cloud'||S.kind==='final'||(a&&a.status!=='open'))){this.xk=k;this.pull()}
    this.draw();
  },
  /* export yalnızca sunucu yetkisiyle çağrılır; arka arkaya istekler birleştirilir. */
  async pull(){
    if(this.px){this.pa=true;return}this.px=true;const l=this.link;
    try{const r=await l.rpc('export');if(Array.isArray(r)&&l===this.link){this.rows=r;this.draw()}}
    catch(e){this.xk='';if(!isNet(e)&&!l.stopped)toast(trErr(e),true)}
    finally{this.px=false;if(this.pa){this.pa=false;setTimeout(()=>this.pull(),500)}}
  },
  cloudRows(){const c=this.rows.filter(r=>r.kind==='word_cloud'),a=this.st?.activity,id=a?.kind==='word_cloud'?a.id:c.at(-1)?.activity_id;return c.filter(r=>r.activity_id===id)},
  /* Her soru için açıklanan son etkinliğin sonucu. Açıklanmayanlar projektöre gitmez. */
  results(){
    const m=new Map();
    for(const r of this.rows)if(r.kind==='poll'&&this.shown.includes(r.activity_id)){
      const d=defOf(r.slide_index,r.prompt);if(!d)continue;const k=r.slide_index+d.k;let o=m.get(k);
      if(!o||o.id!==r.activity_id)m.set(k,o={id:r.activity_id,slide:r.slide_index,key:d.truth&&SLIDES[r.slide_index].human?'truth':d.k,tr:d.truth,q:r.prompt,v:{}});
      o.v[r.value]=(o.v[r.value]||0)+1}
    return [...m.values()].sort((a,b)=>a.slide-b.slide).map(({id,v,...o})=>({...o,results:Object.entries(v).map(([value,count])=>({value,count}))}));
  },
  truths(res){const t=new Set(res.filter(r=>r.tr).map(r=>SLIDES[r.slide].id)),a=this.st.activity;if(a?.status==='revealed'&&defOf(this.i,a.prompt)?.truth)t.add(SLIDES[this.i].id);return[...t]},
  /* Projektöre giden veri: yalnızca gösterilmesi onaylanan alanlar. Yetki, token, gizlenen kelime gitmez. */
  snap(){
    const s=this.st,a=actOf(s),res=this.results();
    return{mode:'stage',phase:s.phase,i:this.i,count:s.participant_count,code:this.code,join:joinURL(this.code),offset:srvOffset,res,truth:this.truths(res),
      act:a&&{slide:a.slide,kind:a.kind,prompt:a.prompt,status:a.status,closes_at:a.closes_at,response_count:a.response_count,results:a.status==='revealed'?a.results:null},
      cloud:{words:this.mirror?Cloud.words(this.cloudRows(),this.hidden):[]}};
  },
  draw(){
    if(!this.st||!$('#hprev'))return;const s=this.st,S=SLIDES[this.i],sn=this.snap(),nx=this.nextIndex();
    this.prev.show(this.i,sn);$('#hmini').classList.toggle('none',nx==null);
    if(nx!=null&&this.mi!==nx){this.mi=nx;this.mini.show(nx,{...sn,act:null,res:[],truth:[],cloud:{words:[]}})}
    setText($('#hcode'),this.code);setText($('#hcount'),s.participant_count+' katılımcı');setText($('#hpos'),S.backup?'Yedek slayt':`${this.i+1} / ${MAIN}`);setText($('#hnx'),nx!=null?(S.backup?'Dönüş: ':'Sırada: ')+SLIDES[nx].title:'Ana akışın sonu');
    const n=$('#hnext');n.textContent=s.phase==='lobby'?'Sunumu başlat':S.backup?'Ana akışa dön':'İleri →';n.disabled=s.phase==='ended'||(nx==null&&s.phase!=='lobby');$('#hback').disabled=s.phase!=='presenting'||this.i===0;
    if(this.nk!==this.i){this.nk=this.i;const N=S.notes;$('#hnotes').replaceChildren(...[el('h2',{text:S.title}),el('p',{class:'nt',text:S.backup?'Yedek, süre planına dahil değil':`${clock(S.sec)} · plana göre bitiş ${clock(planEnd(this.i))}`}),el('ul',{},N.cues.map(c=>el('li',{text:c}))),N.ask?el('p',{class:'ask',text:N.ask}):null,N.next?el('p',{class:'nxt',text:'Geçiş: '+N.next}):null].filter(Boolean))}
    this.controls(S,s);this.moderate(S);this.push(sn);if(this.pn)this.people();
  },
  push(sn=this.snap()){for(const w of [...this.wins]){if(w.closed){this.wins.delete(w);continue}try{w.postMessage({yzt:'snap',snap:sn},ORG)}catch{this.wins.delete(w)}}},
  pollsOf(S){return S.polls||(S.kind==='cloud'?[{q:S.title,k:'w',main:1}]:[])},
  last(p){const r=this.rows.filter(x=>x.slide_index===this.i&&x.prompt===p.q),id=r.at(-1)?.activity_id;return id?{id,n:r.filter(x=>x.activity_id===id).length}:null},
  controls(S,s){
    const h=$('#hact'),a=S.kind&&S.kind!=='final'?s.activity:null,polls=this.pollsOf(S);
    const k=JSON.stringify([this.i,s.phase,a?.id,a?.status,polls.map(p=>this.last(p)),a?.kind==='poll'&&s.results,this.armed]);
    if(h.dataset.k===k){setText($('[data-rc]',h),a?`${a.response_count} / ${s.participant_count} cevap`:'');return}h.dataset.k=k;
    if(s.phase!=='presenting')return h.replaceChildren(el('p',{class:'hintbox',text:s.phase==='lobby'?'Katılımcılar QR kodunu okutuyor. Hazır olduğunda sunumu başlat.':'Oturum bitti. Oturum menüsünden CSV indirebilir ve odayı silebilirsin.'}));
    if(!polls.length)return h.replaceChildren();
    const dur=store.get('sure',20),sel=el('select',{id:'dur',onchange:e=>store.set('sure',+e.target.value)},[[20,'20 sn'],[30,'30 sn'],[40,'40 sn'],[60,'60 sn'],[90,'90 sn'],[0,'Süresiz']].map(([v,t])=>el('option',{value:v,selected:v===dur,text:t})));
    const open=a?.status==='open',names={idle:'Açılmadı',open:'Açık',closed:'Kapandı, sonuç gizli',revealed:'Açıklandı'};
    const rows=polls.map(p=>{
      const cur=a?.prompt===p.q,l=this.last(p),st=cur?a.status:l?(this.shown.includes(l.id)?'revealed':'closed'):'idle';
      return el('div',{class:'prow '+(cur?'cur ':'')+st},
        el('div',{class:'pi'},el('b',{text:p.q}),el('small',{text:(p.main?'':'Yedek soru. ')+(p.truth?'Açıklanınca üreticiler de görünür. ':'')+names[st]+(!cur&&l?`, ${l.n} cevap`:'')}),cur?el('small',{'data-rc':'',text:`${a.response_count} / ${s.participant_count} cevap`}):null),
        cur&&open?el('button',{class:'btn',onclick:()=>this.act('close',{activity_id:a.id}),text:'Kapat'}):cur&&st==='closed'?el('button',{class:'btn red',onclick:()=>this.act('reveal',{activity_id:a.id}),text:S.kind==='cloud'?'Telefonlara da aç':'Sonucu açıkla'}):null,
        !open?el('button',{class:'btn '+(st==='idle'?'':'ghost'),onclick:()=>this.open(S,p,st!=='idle'),text:st==='idle'?'Aç':this.armed===p.k?'Emin misin? Baştan açılır':'Yeniden aç'}):null)});
    const priv=a?.kind==='poll'&&s.results?el('div',{class:'priv'},el('small',{text:a.status==='revealed'?'Sonuç':'Yalnızca sen görüyorsun'}),S.opts.map((o,i)=>{const t=sumv(s.results),c=cnt(s.results,o),b=el('div',{class:'pv'},el('b',{text:o}),el('i'),el('span',{text:`%${shares(S.opts,s.results)[o]} (${c})`}));b.style.setProperty('--v',t?c/t:0);b.style.setProperty('--c',COLORS[i]);return b})):null;
    h.replaceChildren(...[el('div',{class:'ahead'},el('h2',{text:S.kind==='cloud'?'Kelime bulutu':'Oylama'}),el('label',{for:'dur',text:'Süre'}),sel),...rows,priv].filter(Boolean));
  },
  open(S,p,again){
    if(again&&this.armed!==p.k){this.armed=p.k;this.draw();setTimeout(()=>{this.armed=null;this.draw()},4000);return}
    this.armed=null;const cloud=S.kind==='cloud',d=store.get('sure',20);
    return this.act('open',{kind:cloud?'word_cloud':'poll',prompt:p.q,options:cloud?[]:S.opts,...(d?{duration_seconds:cloud?Math.max(d,60):d}:{})});
  },
  moderate(S){
    const h=$('#hmod');if(S.kind!=='cloud'&&S.kind!=='final'){if(h.dataset.k){h.replaceChildren();h.dataset.k=''}return}
    const all=Cloud.words(this.cloudRows()),k=JSON.stringify([all,[...this.hidden],this.mirror]);if(h.dataset.k===k)return;h.dataset.k=k;
    h.replaceChildren(el('label',{class:'sw'},el('input',{type:'checkbox',checked:this.mirror,onchange:e=>{this.mirror=e.target.checked;this.keep();this.draw()}}),'Bulutu projektöre canlı yansıt'),
      all.length?el('ul',{class:'mod'},all.map(({w,names})=>{const off=this.hidden.has(w);return el('li',{class:off?'off':''},el('span',{},el('b',{text:trTitle(w)}),el('small',{text:names.join(', ')})),el('button',{class:'lnk',onclick:()=>{off?this.hidden.delete(w):this.hidden.add(w);this.keep();this.draw()},text:off?'Göster':'Gizle'}))})):el('p',{class:'hintbox',text:'Henüz kelime gelmedi.'}));
  },
  async act(a,p={}){
    if(this.busy)return false;this.busy=true;document.body.classList.add('busy');
    try{const d=await this.link.rpc(a,p);if(d?.server_time)this.link.accept(d);return d}
    catch(e){toast(trErr(e),true);if(!isGone(e))this.link.poke(true);return false}
    finally{this.busy=false;document.body.classList.remove('busy')}
  },
  nextIndex(){if(SLIDES[this.i].backup)return this.ret??MAIN-1;return this.i+1<MAIN?this.i+1:null},
  async move(d){
    const s=this.st;if(!s||s.phase==='ended')return;
    if(s.phase==='lobby'){if(d>0)await this.act('start');return}
    const t=d>0||SLIDES[this.i].backup?this.nextIndex():this.i-1;if(t==null||t<0)return;return this.goto(t);
  },
  async goto(t){
    const a=this.st?.activity;if(this.st?.phase!=='presenting')return toast('Önce sunumu başlat.');if(t===this.i)return;
    if(a?.status==='open'&&!(a.closes_at&&Date.parse(a.closes_at)<=srvNow())){
      if(this.skip!==a.id){this.skip=a.id;setTimeout(()=>this.skip=null,4000);return toast('Etkinlik hâlâ açık. Kapatıp ilerlemek için bir kez daha bas.')}
      if(!await this.act('close',{activity_id:a.id}))return}
    if(SLIDES[t].backup&&!SLIDES[this.i].backup){this.ret=this.i;this.keep()}
    return this.act('slide',{slide_index:t});
  },
  openStage(){const w=window.open(location.pathname+'?mode=projektor','yzt-projektor','popup,width=1280,height=720');if(!w)return toast('Tarayıcı pencereyi engelledi. Açılır pencerelere izin ver.',true);this.wins.add(w)},
  people(){const u=$('#plist');if(!u)return;const p=this.st.participants||[],k=JSON.stringify(p);setText($('#pcount'),p.length+' katılımcı');if(u.dataset.k===k)return;u.dataset.k=k;u.replaceChildren(...p.map(x=>el('li',{text:x.name})))},
  panel(t){
    $('dialog')?.remove();const d=el('dialog',{class:'panel p-'+t}),head=h=>el('div',{class:'ph'},el('h2',{text:h}),el('button',{class:'btn ghost',onclick:()=>d.close(),text:'Kapat'}));
    d.addEventListener('close',()=>{d.remove();this.pn=false});
    if(t==='qr'){
      const u=joinURL(this.code),q=el('div',{class:'qr'});q.innerHTML=qrSVG(u);
      d.append(head('Katılım'));if(!isPublic())d.append(el('p',{class:'warnbox',text:'Bu adres herkese açık HTTPS değil. Telefonlar bu QR ile bağlanamaz.'}));
      d.append(el('div',{class:'two'},el('div',{},q,el('p',{class:'bigcode',text:this.code}),el('button',{class:'btn ghost',onclick:()=>navigator.clipboard.writeText(u).then(()=>toast('Bağlantı kopyalandı.'),()=>toast(u)),text:'Bağlantıyı kopyala'})),el('div',{},el('h3',{id:'pcount'}),el('ul',{id:'plist',class:'plist'}))));this.pn=true;
    }else if(t==='all'){
      d.append(head('Slaytlar'),el('div',{class:'thumbs'},SLIDES.map((S,i)=>{const b=el('div',{class:'tb'}),c=el('button',{class:'th'+(i===this.i?' cur':''),onclick:()=>{d.close();this.goto(i)}},b,el('span',{text:(S.backup?'Yedek':i+1)+' · '+S.title}));c._b=b;c._i=i;return c})));
    }else{
      const ended=this.st?.phase==='ended',row=(p,b)=>el('div',{class:'erow'},el('p',{text:p}),b);
      const e=el('button',{class:'btn red',disabled:ended,onclick:async()=>{if(await this.act('end')){d.close();this.panel('end')}},text:ended?'Oturum bitti':'Oturumu bitir'});
      const rm=el('button',{class:'btn red',text:'Odayı ve verileri sil',onclick:async()=>{if(!rm._a){rm._a=1;rm.textContent='Geri alınamaz. Silmek için tekrar bas';return}if(await this.act('delete')){d.close();this.leave();this.lobby('Oda ve tüm cevaplar silindi.')}}});
      d.append(head('Oturum'),row('İsimler ve cevaplar dahil bütün kayıtları indirir.',el('button',{class:'btn',onclick:()=>this.csv(),text:'CSV indir'})),row('Katılımı kapatır, yeni cevap alınmaz. Sonuçlar silinmez.',e),row('Veriler kendiliğinden silinmez. Önce CSV dosyasını indir, sonra odayı sil.',rm));
    }
    document.body.append(d);d.showModal();if(t==='qr')this.people();
    if(t==='all')$$('.th',d).forEach(c=>new Stage(c._b).show(c._i,{mode:'stage',phase:'presenting',count:0,res:[],truth:[],cloud:{words:[]}}));
  },
  async csv(){
    const r=await this.act('export');if(!r)return;if(!r.length)return toast('Henüz kayıtlı cevap yok.');
    const q=v=>{v=String(v??'');if(/^[=+\-@\t\r]/.test(v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'};
    const t='﻿'+[['Slayt','Tür','Soru','Cevap','Katılımcı','Zaman'].map(q).join(';'),...r.map(x=>[x.slide_index+1,x.kind==='poll'?'Oylama':'Kelime bulutu',x.prompt,x.value,x.participant,x.submitted_at].map(q).join(';'))].join('\r\n');
    const u=URL.createObjectURL(new Blob([t],{type:'text/csv;charset=utf-8'})),a=el('a',{href:u,download:`sinif-sonuclari-${this.code}.csv`});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);this.csvText=t;
  },
  key(k){
    if(!this.st||$('dialog[open]'))return;
    if(['ArrowRight','PageDown',' '].includes(k))this.move(1);else if(['ArrowLeft','PageUp'].includes(k))this.move(-1);
    else if(/^o$/i.test(k))this.step();else if(/^p$/i.test(k))this.openStage();else if(/^s$/i.test(k))this.panel('all');
  },
  /* "O" tuşu: sıradaki etkinlik adımı (aç → kapat → açıkla → sıradaki soruyu aç) */
  step(){
    const S=SLIDES[this.i],a=this.st.activity;if(!S.kind||S.kind==='final'||this.st.phase!=='presenting')return;
    if(a?.status==='open')return this.act('close',{activity_id:a.id});if(a?.status==='closed')return this.act('reveal',{activity_id:a.id});
    const n=this.pollsOf(S).find(p=>p.main&&!this.last(p)&&a?.prompt!==p.q);if(n)this.open(S,n);
  }
};
addEventListener('message',e=>{
  if(!sameOrigin(e)||!Host.link||!e.data?.yzt)return;
  if(e.data.yzt==='hello'&&e.source?.opener===window){Host.wins.add(e.source);if(Host.st)Host.push()}
  else if(e.data.yzt==='key'&&Host.wins.has(e.source))Host.key(String(e.data.k));
});

/* ───────── Projektör ───────── */
const fullscreen=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})};
const Proj={init(){
  page('proj',el('div',{id:'st'}),el('div',{id:'pmsg',text:'Bu pencereyi sunucu ekranındaki “Projektörü aç” düğmesiyle aç.'}),el('button',{id:'fs',class:'btn',onclick:fullscreen,text:'Tam ekran (F)'}));
  const st=new Stage($('#st'),{live:true}),op=window.opener;
  addEventListener('message',e=>{
    if(!sameOrigin(e)||e.source!==op||!e.data?.yzt)return;
    if(e.data.yzt==='bye'){$('#pmsg').hidden=false;setText($('#pmsg'),'Oturum kapandı.')}
    if(e.data.yzt==='snap'){const s=e.data.snap;srvOffset=s.offset;$('#pmsg').hidden=true;st.show(s.i,s)}});
  const hi=()=>{try{op?.postMessage({yzt:'hello'},ORG)}catch{}};hi();setInterval(hi,2000);
  let t;addEventListener('mousemove',()=>{document.body.classList.add('mv');clearTimeout(t);t=setTimeout(()=>document.body.classList.remove('mv'),1800)});
  document.addEventListener('keydown',e=>{if(/^f$/i.test(e.key))return fullscreen();if(/^(Arrow(Left|Right)|Page(Up|Down)| |o)$/i.test(e.key)){e.preventDefault();op?.postMessage({yzt:'key',k:e.key},ORG)}});
}};

/* ───────── Bağlantısız izleme ve demo ───────── */
const DEMO=[['özgünlük','Deniz'],['hayal gücü','Ece'],['merak','Ali'],['Özgünlük','Su'],['cesaret','Mert'],['oyun','İpek'],['hayal gücü','Can'],['özgünlük','Ada'],['ışık','Işıl'],['sezgi','Ömer'],['bağlantı kurmak','Yağmur'],['merak','Ege'],['kural bozmak','Naz'],['özgünlük','Arda'],['deneyim','Selin'],['özgünlük','Bora'],['duygu','Ela'],['özgünlük','Kerem'],['hayal gücü','Defne'],['özgünlük','Lara'],['hata','Emir'],['özgünlük','Duru']].map(([value,participant])=>({value,participant}));
const Off={i:0,
  init(demo){
    this.demo=demo;this.truth=new Set();this.n=0;
    page('off',...[el('div',{id:'st'}),demo?el('div',{class:'demo',text:'DEMO: örnek veri, gerçek sınıf cevabı değil'}):null,
      el('nav',{class:'onav'},el('button',{class:'btn ghost',onclick:()=>this.go(-1),text:'←','aria-label':'Önceki slayt'}),el('span',{id:'opos'}),
        el('button',{class:'btn ghost',id:'otruth',onclick:()=>{const id=SLIDES[this.i].id;this.truth.has(id)?this.truth.delete(id):this.truth.add(id);this.draw()}}),
        el('button',{class:'btn ghost',onclick:fullscreen,text:'Tam ekran'}),el('a',{class:'btn ghost',href:location.pathname,text:'Çık'}),el('button',{class:'btn',onclick:()=>this.go(1),text:'→','aria-label':'Sonraki slayt'}))].filter(Boolean));
    this.st=new Stage($('#st'),{live:true});const h=+location.hash.slice(1);if(h>0&&h<=SLIDES.length)this.i=h-1;if(demo&&SLIDES[this.i].kind==='final')this.n=DEMO.length;this.draw();
    document.addEventListener('keydown',e=>{if(['ArrowRight','PageDown',' '].includes(e.key)){if(e.key===' '&&e.target.tagName==='BUTTON')return;e.preventDefault();this.go(1)}else if(['ArrowLeft','PageUp'].includes(e.key))this.go(-1);else if(/^f$/i.test(e.key))fullscreen()});
    if(demo)setInterval(()=>{if(SLIDES[this.i].kind==='cloud'&&this.n<DEMO.length){this.n++;this.draw()}},700);
  },
  go(d){const t=this.i+d;if(t<0||t>=SLIDES.length)return;this.i=t;if(this.demo)this.n=SLIDES[t].kind==='final'?DEMO.length:0;try{history.replaceState(null,'','#'+(t+1))}catch{}this.draw()},
  draw(){
    const S=SLIDES[this.i],poll=S.polls,tr=this.truth.has(S.id);
    setText($('#opos'),S.backup?'Yedek':`${this.i+1} / ${MAIN}`);const b=$('#otruth');b.hidden=!poll;b.textContent=tr?'Üreticileri gizle':'Üreticileri göster';
    let sn={mode:'offline',phase:'presenting',i:this.i,count:0,res:[],truth:tr?[S.id]:[],cloud:{words:[]}};
    if(this.demo){
      const fake=(x,j)=>x.opts.map((o,n)=>({value:o,count:x.opts.length===2?[[10,18],[19,9]][(n+j)%2][j%2]:[5,11,8,4,3][(n+j)%5]}));
      const res=SLIDES.flatMap((x,i)=>x.backup?[]:(x.polls||[]).filter(p=>p.main).map((p,j)=>({slide:i,key:p.truth&&x.human?'truth':p.k,q:p.q,results:fake(x,j)})));
      const v=poll?fake(S,1):null;
      sn={...sn,demo:true,count:28,res,cloud:{words:Cloud.words(DEMO.slice(0,this.n))},act:poll?{slide:this.i,kind:'poll',prompt:(poll.find(p=>p.truth)||poll[0]).q,status:tr?'revealed':'open',closes_at:null,response_count:tr?sumv(v):19,results:v}:S.kind==='cloud'?{slide:this.i,kind:'word_cloud',status:'open',response_count:this.n,prompt:S.title}:null};
    }
    this.st.show(this.i,sn);
  }
};

/* ───────── Başlangıç ───────── */
(function(){
  const q=new URLSearchParams(location.search),room=(q.get('room')||'').trim().toUpperCase(),m=q.get('mode');
  if(room)Aud.init(room);else if(m==='sunucu')Host.init();else if(m==='projektor')Proj.init();else if(m==='izle')Off.init(false);else if(m==='demo')Off.init(true);else landing();
  if(m==='sunucu')document.addEventListener('keydown',e=>{
    if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey||(e.key===' '&&e.target.tagName==='BUTTON'))return;
    if(/^(Arrow(Left|Right)|Page(Up|Down)| )$/.test(e.key))e.preventDefault();Host.key(e.key)});
})();

'use strict';
/* ───────── Yardımcılar ───────── */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* el(): metni her zaman textContent olarak yazar; katılımcı metni asla HTML olarak yorumlanmaz. */
function el(tag,props={},...kids){const n=document.createElement(tag);for(const[k,v]of Object.entries(props)){if(v==null||v===false)continue;if(k==='class')n.className=v;else if(k.startsWith('on'))n.addEventListener(k.slice(2),v);else if(k==='text')n.textContent=v;else n.setAttribute(k,v===true?'':v)}for(const c of kids.flat())if(c!=null&&c!==false)n.append(c);return n}
const trLower=s=>String(s??'').normalize('NFC').trim().replace(/\s+/g,' ').toLocaleLowerCase('tr-TR');
const trTitle=s=>s?s[0].toLocaleUpperCase('tr-TR')+s.slice(1):s;
const clock=s=>{s=Math.max(0,Math.round(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const pct=(n,t)=>t?Math.round(n/t*100):0;
/* Yüzdeler toplamda tam 100 etsin (en büyük kalan yöntemi). */
function shares(opts,res){const t=res.reduce((a,x)=>a+x.count,0),v=opts.map(o=>(res.find(r=>r.value===o)?.count||0)/(t||1)*100),f=v.map(Math.floor);if(t){let k=100-f.reduce((a,x)=>a+x,0);v.map((x,i)=>[x-f[i],i]).sort((a,b)=>b[0]-a[0]).forEach(([,i])=>{if(k>0){f[i]++;k--}})}return Object.fromEntries(opts.map((o,i)=>[o,f[i]]))}
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const store={get(k,d=null){try{return JSON.parse(localStorage.getItem('yzt:'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('yzt:'+k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem('yzt:'+k)}catch{}}};
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const COLORS=['#1F45FC','#FF3D1F','#00A35B','#FFC700','#FF6BB0'];
let toastT;function toast(msg,bad){let t=$('#toast');if(!t){t=el('div',{id:'toast',role:'status'});document.body.append(t)}t.textContent=msg;t.className=bad?'on bad':'on';clearTimeout(toastT);toastT=setTimeout(()=>t.className='',5200)}

/* ───────── Düzen → bozulma ızgarası (Molnár'ın yönteminden esinle, bu sunum için kodlandı) ───────── */
function gridArt(box,{n=9,seed=7,joined=0,animate=false}={}){
  const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','-20 -20 1040 1040');svg.setAttribute('aria-hidden','true');box.replaceChildren(svg);
  const r=rng(seed),c=1000/n,cells=[];
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=((x+y)/(2*n-2))**1.9,rings=3+Math.floor(r()*3),g=document.createElementNS(NS,'g'),paths=[];
    for(let i=0;i<rings;i++){const p=document.createElementNS(NS,'path'),half=c*.45*(1-i/rings);p.setAttribute('fill','none');p.setAttribute('stroke-width','3.4');g.append(p);paths.push({p,half,j:Array.from({length:8},()=>(r()-.5)*2)})}
    svg.append(g);cells.push({g,paths,k,cx:x*c+c/2,cy:y*c+c/2,o:r()})}
  const draw=a=>{for(const q of cells)for(const s of q.paths){const d=q.k*c*.42*a;const P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v],i)=>[(q.cx+u*s.half+s.j[i*2]*d).toFixed(1),(q.cy+v*s.half+s.j[i*2+1]*d).toFixed(1)]);s.p.setAttribute('d','M'+P.map(p=>p.join(' ')).join('L')+'Z')}};
  const order=[...cells].sort((a,b)=>a.o-b.o);
  const paint=m=>order.forEach((q,i)=>{const on=i<m,ln=['#1F45FC','#FF3D1F','#00A35B','#FF6BB0','#111'][Math.floor(q.o*977)%5];q.g.setAttribute('stroke',on?COLORS[i%5]:ln);q.paths[0].p.setAttribute('fill',on?COLORS[i%5]:'none');q.paths.forEach((s,j)=>{if(j)s.p.setAttribute('stroke',on?'#fff':ln)})});
  paint(joined);
  if(animate&&!calm.matches){const t0=performance.now();const f=t=>{const a=Math.min(1,(t-t0)/2600);draw(1-(1-a)**3);if(a<1&&svg.isConnected)requestAnimationFrame(f)};draw(0);requestAnimationFrame(f);setTimeout(()=>draw(1),2900)}else draw(1);
  return {paint}}

/* ───────── QR ───────── */
function qrSVG(url){const q=qrcode(0,'M');q.addData(url);q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x+2} ${y+2}h1v1h-1z`;return `<svg viewBox="0 0 ${n+4} ${n+4}" shape-rendering="crispEdges" role="img" aria-label="Katılım QR kodu"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#111"/></svg>`}
const isPublic=()=>location.protocol==='https:'&&!/^(localhost|127\.|\[::1\])/.test(location.hostname);
function joinURL(code){const u=new URL(location.href);u.search='';u.hash='';u.searchParams.set('room',code);return u.href}

/* ───────── İsimli kelime bulutu ───────── */
class Cloud{
  constructor(box){this.box=box;this.items=new Map();this.page=0;this.scale=0;box.classList.add('cloud');this.pager=el('div',{class:'cpage'});this.timer=setInterval(()=>this.tick(),3600)}
  static words(rows,hidden=new Set()){const m=new Map();for(const r of rows){const w=trLower(r.value);if(!w||hidden.has(w))continue;if(!m.has(w))m.set(w,[]);m.get(w).push(r.participant)}return [...m].map(([w,names])=>({w,names})).sort((a,b)=>b.names.length-a.names.length)}
  tick(){if(!this.box.isConnected){if(this.seen)clearInterval(this.timer);return}this.seen=true;
    for(const it of this.items.values())if(it.names.length>it.per){it.np=(it.np+1)%Math.ceil(it.names.length/it.per);this.names(it)}
    if(this.pages>1&&(this.beat=(this.beat||0)+1)%2===0){this.page=(this.page+1)%this.pages;this.show()}}
  names(it){const part=it.names.slice(it.np*it.per,(it.np+1)*it.per);it.nb.replaceChildren(...part.map(n=>el('span',{text:n})));if(it.names.length>it.per)it.nb.append(el('i',{text:`${it.np+1}/${Math.ceil(it.names.length/it.per)}`}))}
  set(words){const W=this.box.clientWidth,H=this.box.clientHeight;if(!W||!H){if(this.box.isConnected)requestAnimationFrame(()=>this.set(words));return}
    const sig=JSON.stringify(words)+W+'x'+H;if(sig===this.sig)return;this.sig=sig;
    const keep=new Set(words.map(x=>x.w));for(const[w,it]of this.items)if(!keep.has(w)){it.n.remove();this.items.delete(w)}
    words.forEach(({w,names})=>{let it=this.items.get(w);if(!it){let h=0;for(const c of w)h=h*31+c.charCodeAt(0)|0;const n=el('div',{class:'cw new'},el('b',{text:trTitle(w)}),el('div',{class:'cn'}));n.style.setProperty('--c',['#1F45FC','#E8290B','#008A4C','#111','#D6297F'][Math.abs(h)%5]);this.box.append(n);it={w,n,nb:n.lastChild,np:0,fresh:true,names:[]};this.items.set(w,it)}
      it.grew=it.names.length!==names.length;it.names=names;it.per=names.length>6?6:names.length||1;if(it.np*it.per>=names.length)it.np=0;this.names(it)});
    const list=words.map(x=>this.items.get(x.w)),max=Math.max(1,...list.map(i=>i.names.length));
    const n=list.length,scales=[2.8,2.4,2.1,1.75,1.45,1.2,1,.84,.7,.6].filter(s=>s<=(n<4?2.8:n<8?2.4:n<14?1.75:1.45));
    let ok=false;if(this.scale&&scales.includes(this.scale))ok=this.layout(list,max,this.scale,W,H,true)||this.layout(list,max,this.scale,W,H,false);
    if(!ok)for(const s of scales){if(this.layout(list,max,s,W,H,false)){ok=true;this.scale=s;break}}
    if(!ok){this.scale=scales.at(-1);this.paged(list,max,W,H)}else{this.pages=1;this.page=0;list.forEach(i=>i.pg=0);if(list.length){const x0=Math.min(...list.map(i=>i.x)),x1=Math.max(...list.map(i=>i.x+i.bw)),y0=Math.min(...list.map(i=>i.y)),y1=Math.max(...list.map(i=>i.y+i.bh)),dx=(W-x0-x1)/2,dy=(H-y0-y1)/2;list.forEach(i=>{i.x+=dx;i.y+=dy})}}
    this.show();requestAnimationFrame(()=>requestAnimationFrame(()=>list.forEach(i=>i.n.classList.remove('new'))))}
  size(it,max,s){const f=Math.round((46+(it.names.length-1)*46/Math.max(2,max-1)*Math.min(1,(max-1)/3)+Math.min(it.names.length-1,6)*5)*s);const b=it.n.firstChild;if(it.f!==f){b.style.fontSize=f+'px';it.f=f}it.nb.style.fontSize=Math.max(22,Math.round(26*Math.min(1.25,s)))+'px';it.bw=it.n.offsetWidth+26;it.bh=it.n.offsetHeight+16}
  fits(it,x,y,placed,W,H){if(x<0||y<0||x+it.bw>W||y+it.bh>H)return false;return!placed.some(p=>x<p.x+p.bw&&x+it.bw>p.x&&y<p.y+p.bh&&y+it.bh>p.y)}
  layout(list,max,s,W,H,stay,partial){const placed=[],left=[];for(const it of list)this.size(it,max,s);
    if(stay)for(const it of list)if(!it.fresh&&!it.grew&&it.x!=null&&this.fits(it,it.x,it.y,placed,W,H))placed.push({...it,ref:it});
    for(const it of list){if(placed.some(p=>p.ref===it))continue;let cx=W/2,cy=H/2;if(stay&&it.x!=null){cx=it.x+it.bw/2;cy=it.y+it.bh/2}
      let hit=null;for(let t=0;t<1500;t++){const a=t*.35,r=t*.62,x=cx+Math.cos(a)*r*(W/H)*.8-it.bw/2,y=cy+Math.sin(a)*r-it.bh/2;if(this.fits(it,x,y,placed,W,H)){hit=[x,y];break}}
      if(!hit){if(partial){left.push(it);continue}return false}placed.push({...it,x:hit[0],y:hit[1],ref:it})}
    for(const p of placed){p.ref.x=p.x;p.ref.y=p.y;p.ref.fresh=false}return partial?left:true}
  paged(list,max,W,H){let rest=list,pg=0;while(rest.length&&pg<12){const left=this.layout(rest,max,this.scale,W,H,false,true);rest.filter(i=>!left.includes(i)).forEach(i=>i.pg=pg);if(left.length===rest.length)break;rest=left;pg++}this.pages=pg;this.page%=pg||1}
  show(){for(const it of this.items.values()){it.n.style.transform=`translate(${it.x|0}px,${it.y|0}px)`;it.n.classList.toggle('off',(it.pg||0)!==this.page)}if(this.pages>1){this.pager.textContent=`${this.page+1} / ${this.pages}`;this.box.append(this.pager)}else this.pager.remove()}
}

/* ───────── Slayt çizimi ───────── */
const MAIN=SLIDES.filter(s=>!s.backup).length;
function renderSlide(i,{live=false}={}){
  const s=SLIDES[i],n=el('section',{class:`slide s-${s.id} ${s.cls||''}`,'data-id':s.id,'aria-label':s.title});
  n.innerHTML=s.html()+(s.bare?'':`<footer class="foot"><span>Yapay Zekâ ve Tasarım</span><span class="no">${s.backup?'Yedek':String(i+1).padStart(2,'0')}</span></footer>`);
  $$('[data-grid]',n).forEach(b=>{n._grid=gridArt(b,{animate:live,joined:+b.dataset.grid||0})});
  n._i=i;n._live=live;if(live)n.classList.add('enter');return n}

const sumv=r=>r.reduce((a,x)=>a+x.count,0), cnt=(r,v)=>r.find(x=>x.value===v)?.count||0;
function setText(n,t){if(n&&n.textContent!==String(t))n.textContent=t}

/* paint(): yalnızca ilgili alanları günceller, slaytı yeniden kurmaz. */
function paint(n,snap){
  const s=SLIDES[n._i],a=snap.act&&snap.act.slide===n._i?snap.act:null;
  n.classList.toggle('is-lobby',snap.phase==='lobby');
  if(s.id==='acilis'&&snap.join){const q=$('[data-qr]',n);if(q&&q.dataset.u!==snap.join){q.dataset.u=snap.join;q.innerHTML=qrSVG(snap.join)}setText($('[data-code]',n),snap.code||'');setText($('[data-url]',n),snap.join.replace(/^https?:\/\//,'').replace(/\?.*/,''))}
  $$('[data-count]',n).forEach(x=>setText(x,snap.count??0));
  if(n._grid&&(s.id==='acilis'||s.id==='kapanis')&&n._j!==snap.count){n._j=snap.count;n._grid.paint(snap.count||0)}
  n.classList.toggle('no-live',snap.mode==='offline'&&!snap.demo);
  if(s.kind==='ab'||s.kind==='multi')paintPoll(n,s,a,snap);
  if(s.kind==='cloud')paintCloud(n,s,a,snap);
  if(s.kind==='final')paintFinal(n,snap);
}
function paintPoll(n,s,a,snap){
  const st=a?.status||'idle',res=st==='revealed'&&a.results?a.results:null,truth=!!snap.truth?.includes(s.id);
  n.dataset.st=st;n.classList.toggle('truth',truth);
  setText($('[data-q]',n),a?a.prompt:s.title);
  const m=$('[data-meta]',n);let key=st+(a?.closes_at||'');
  if(m.dataset.k!==key){m.dataset.k=key;m.replaceChildren();
    if(st==='open'){if(a.closes_at)m.append(el('b',{class:'tick','data-until':a.closes_at,text:''}));m.append(el('span',{text:'Telefonundan oyla'}))}
    else if(st==='closed')m.append(el('span',{text:'Oylama kapandı'}));
    m.append(el('span',{class:'votes','data-votes':''}))}
  setText($('[data-votes]',m),a?(st==='open'?`${a.response_count} / ${snap.count} oy`:`${a.response_count} oy`):'');
  const sh=res?shares(s.opts,res):{},tot=res?sumv(res):0,top=res?Math.max(...res.map(r=>r.count),0):0;
  $$('[data-bar]',n).forEach(b=>{const c=res?cnt(res,b.dataset.bar):0;b.style.setProperty('--v',tot?c/tot:0);b.classList.toggle('on',!!res);b.classList.toggle('in',tot>0&&c/tot>=.3);b.classList.toggle('top',!!res&&c===top&&c>0);setText($('[data-pct]',b),res?'%'+sh[b.dataset.bar]:'')});
  const x=$('[data-extra]',n);if(x){const o=truth&&(snap.res||[]).filter(r=>r.slide===n._i&&r.key!=='truth'&&r.q!==a?.prompt)[0];setText(x,o?`${o.q.replace('?','')}: `+[...o.results].sort((p,q)=>q.count-p.count).map(r=>`${r.value} %${shares(s.opts,o.results)[r.value]}`).join(' · '):'')}
}
function paintCloud(n,s,a,snap){
  const c=snap.cloud||{words:[]},has=c.words.length>0,done=a&&a.status!=='open';
  n.classList.toggle('has',has);n.classList.toggle('done',!!done&&has);
  setText($('[data-q]',n),done&&has?s.after:s.title);
  setText($('[data-cmeta]',n),a?`${a.response_count} cevap · ${snap.count} katılımcı`:'');
  if(!n._cloud)n._cloud=new Cloud($('[data-cloud]',n));n._cloud.set(c.words)}
function paintFinal(n,snap){
  const R=snap.res||[],guess=R.filter(r=>r.key==='truth');let ok=0,tot=0;guess.forEach(r=>{tot+=sumv(r.results);ok+=cnt(r.results,SLIDES[r.slide].human)});
  setText($('[data-f=n]',n),snap.count||'–');setText($('[data-f=ok]',n),tot?'%'+pct(ok,tot):'–');setText($('[data-f=okn]',n),tot?`${tot} tahminin ${ok} tanesi doğru`:'Açıklanmış tahmin sonucu yok');
  const h=$('[data-f=polls]',n),list=R.filter(r=>r.key!=='truth').slice(-4),k=JSON.stringify(list);
  if(h.dataset.k!==k){h.dataset.k=k;h.replaceChildren(...(list.length?list.map(r=>{const t=sumv(r.results),S=SLIDES[r.slide],sh=shares(S.opts,r.results);return el('div',{class:'fp'},el('p',{text:r.q}),el('small',{text:`${S.short} · ${t} oy`}),el('div',{class:'fb'},S.opts.map((o,i)=>{const b=el('i',{title:o});b.style.setProperty('--v',t?cnt(r.results,o)/t:0);b.style.setProperty('--c',COLORS[i]);b.append(el('span',{text:`${o} %${sh[o]}`}));return b})))}):[el('p',{class:'none',text:'Henüz açıklanmış oylama yok.'})]))}
  if(!n._cloud)n._cloud=new Cloud($('[data-cloud]',n));n._cloud.set(snap.cloud?.words||[]);n.classList.toggle('nocloud',!snap.cloud?.words?.length)}
/* Geri sayımlar sunucu saatini (offset) esas alır. */
let srvOffset=0;const srvNow=()=>Date.now()+srvOffset;
setInterval(()=>$$('[data-until]').forEach(b=>{const t=Math.max(0,Math.ceil((Date.parse(b.dataset.until)-srvNow())/1000));setText(b,t);b.classList.toggle('low',t<=5)}),200);

/* Sahne: 1920×1080 tuvali bulunduğu kutuya ölçekler, slayt değişimini yönetir. */
class Stage{
  constructor(box,{live=false}={}){this.box=box;this.live=live;this.c=el('div',{class:'canvas'});box.classList.add('stagebox');box.replaceChildren(this.c);this.fit=this.fit.bind(this);new ResizeObserver(this.fit).observe(box);this.fit()}
  fit(){const k=Math.min(this.box.clientWidth/1920,this.box.clientHeight/1080)||.1;this.c.style.transform=`translate(${(this.box.clientWidth-1920*k)/2}px,${(this.box.clientHeight-1080*k)/2}px) scale(${k})`}
  show(i,snap){if(!this.cur||this.cur._i!==i){const o=this.cur,n=renderSlide(i,{live:this.live});this.c.append(n);this.cur=n;if(o){if(this.live&&!calm.matches){n.classList.add('wipe');setTimeout(()=>{o.remove();n.classList.remove('wipe')},640)}else o.remove()}}paint(this.cur,snap)}
}


/* Tarihçe çizimleri: yöntemleri anlatır, eserlerin kopyası değildir. */
const svgBox=x=>`<svg viewBox="0 0 300 340" fill="none" stroke-linecap="round">${x}</svg>`;
function nakeSVG(){const r=rng(65);let o='';for(let k=0;k<6;k++){let y=40+k*50,p=`M10 ${y}`;for(let x=10;x<285;x+=14+r()*14)p+=`L${x.toFixed(0)} ${(y+(r()-.5)*26).toFixed(0)}`;o+=`<path d="${p}L290 ${y}" stroke="#111" stroke-width="3"/>`;for(let i=0;i<11;i++){const x=20+r()*250;if((i+k)%3)o+=`<path d="M${x} ${y}L${x+(r()-.5)*30} ${y+45}" stroke="#1F45FC" stroke-width="2.5"/>`;else o+=`<circle cx="${x}" cy="${y+22}" r="${6+r()*12}" stroke="#FF3D1F" stroke-width="3"/>`}}return svgBox(o)}
function cohenSVG(){const r=rng(17);let o='';const C=['#FF6BB0','#FFC700','#00A35B','#1F45FC','#FF3D1F'];[[95,90,70],[205,120,62],[110,225,78],[225,245,56],[60,310,34]].forEach(([x,y,R],n)=>{let p=[];for(let i=0;i<9;i++){const a=i/9*6.283,q=R*(.72+r()*.5);p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2].map(v=>v.toFixed(0)).join(' ');let d='M'+m(p[8],p[0]);p.forEach((v,i)=>d+=`Q${v.map(z=>z.toFixed(0)).join(' ')} ${m(v,p[(i+1)%9])}`);o+=`<path d="${d}Z" fill="${C[n]}" stroke="#111" stroke-width="4"/>`});return svgBox(o)}
function ganSVG(){return svgBox('<g stroke-width="5"><rect x="30" y="40" width="104" height="104" fill="#FF6BB0" stroke="#111"/><circle cx="218" cy="248" r="56" fill="#1F45FC" stroke="#111"/><path d="M150 92C230 92 222 130 220 176M208 162l12 16 14-14M148 248C82 248 80 210 82 162M68 176l14-16 14 16" stroke="#111"/></g><g fill="#111" font-family="Archivo" font-weight="700" font-size="25"><text x="30" y="30">Üretici</text><text x="148" y="334">Ayırt edici</text></g>')}
function difSVG(){const r=rng(22);let o='';const C=['#1F45FC','#FF3D1F','#00A35B','#FFC700','#FF6BB0','#111'];for(let y=0;y<17;y++)for(let x=0;x<15;x++){const t=y/16,in_=Math.hypot(x-7,y-12)<4.6;const keep=r()<t*1.25;o+=`<rect x="${x*20}" y="${y*20}" width="20" height="20" fill="${keep?(in_?'#FF3D1F':'#fff'):C[Math.floor(r()*6)]}"/>`}return svgBox(o)}

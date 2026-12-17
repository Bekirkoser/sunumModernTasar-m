// node src/build.mjs : envanter + içerik → tek index.html
import fs from 'node:fs';import path from 'node:path';
const B=import.meta.dirname,ws=B,P=path.dirname(B),rd=f=>fs.readFileSync(path.join(B,f),'utf8');
const inv=n=>{const f=path.join(ws,'inventory',n);return fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):null};
const e=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IMG={},ov=JSON.parse(rd('overrides.json')),exists=f=>fs.existsSync(path.join(P,'assets/images',f));
for(const x of [...(inv('history.json')||[]),...(inv('cases.json')||[])]){if(x.missing)continue;const k=x.slot.replace('.webp',''),f=k+'.webp';if(!exists(f)){console.warn('YOK',f);continue}if(ov.skip.includes(k))continue;
  const lic=(x.license||'').replace(/Public domain.*/i,'Kamu malı').replace(/^CC0.*/,'CC0');IMG[k]={src:'./assets/images/'+f,alt:e(ov.alt[k]||x.title_tr),credit:e((ov.credit[k]||x.credit_tr)+(lic?' · '+lic:''))}}
const X=inv('experiments.json')||{exp3:{prompt:'',items:[]},exp1:[]}; // deney görselleri gelene kadar ilgili slaytlar atlanır
const EXP={live:ov.live,prompt:X.exp3.prompt,pairs:[],models:[]};
for(const p of X.exp1){const n=p.pair,h=path.basename(p.human.file).includes('-a.')?'A':'B';
  for(const l of ['a','b']){const f=`d1-${n}-${l}.webp`;if(!exists(f))throw Error(f);IMG[`d1-${n}-${l}`]={src:'./assets/images/'+f,alt:e(p['alt_'+l+'_tr'])}}
  const hu={t:'İnsan tasarımı',d:e(ov.human[n]||p.human.credit_tr)},ai={t:'Yapay zekâ üretimi',d:e(ov.ai[n]||p.ai.credit_tr)};EXP.pairs.push({field:e(p.field_tr),human:h,truths:h==='A'?[hu,ai]:[ai,hu]})}
for(const m of X.exp3.items){const f=path.basename(m.file),k=f.replace('.webp','');IMG[k]={src:'./assets/images/'+f,alt:e(m.desc_tr)};EXP.models.push({letter:m.letter,img:k,model:e(m.model),note:e(ov.model[m.letter]||m.note_tr)})}
for(const i of [1,2,3,4,5])if(exists(`u-${i}.webp`))IMG['u-'+i]={src:`./assets/images/u-${i}.webp`,alt:'Gürültü giderme adımı '+i};
const F=JSON.parse(rd('facts.json'));{const R=Object.fromEntries(inv('references.json').refs.map(r=>[r.key,r]));F.refs=F.refKeys.map(k=>e(R[k].apa7.replace(/\s*https?:\/\/\S+$/,'')));delete F.refKeys}
const js=s=>s.replace(/<\/script/gi,'<\\/script');
const html=`<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#ffffff">
<meta name="referrer" content="strict-origin">
<meta name="robots" content="noindex">
<meta http-equiv="Content-Security-Policy" content="default-src 'self' file: data: blob:; script-src 'self' 'unsafe-inline' file:; style-src 'self' 'unsafe-inline' file:; connect-src 'self' https://*.supabase.co wss://*.supabase.co ws://127.0.0.1:* ws://localhost:*; img-src 'self' data: blob: file:; font-src 'self' file:; object-src 'none'; base-uri 'none'">
<title>Yapay Zekâ ve Tasarım</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%23FF3D1F' d='M2 4l26-2 2 27-27 1z'/%3E%3Cpath fill='none' stroke='%23fff' stroke-width='2.5' d='M9 10l14-1 1 14-15 1z'/%3E%3C/svg%3E">
<style>
${rd('style.css')}
${rd('slides.css')}</style>
</head>
<body>
<div id="app"><noscript>Bu sunum JavaScript gerektirir.</noscript></div>
<script src="./presentation_config.js"></script>
<script src="./assets/vendor/qrcode.js"></script>
<script src="./assets/vendor/supabase.js"></script>
<script>
/* Görsel envanteri (ayrıntılar: SOURCES.md) */
const IMG=${js(JSON.stringify(IMG,null,1))};
const EXP=${js(JSON.stringify(EXP,null,1))};
const F=${js(JSON.stringify(F,null,1))};
${js(rd('slides.js'))}
${js(rd('core.js').replace("'use strict';",''))}
${js(rd('live.js'))}
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(P,'index.html'),html);console.log('index.html',html.length,'görsel',Object.keys(IMG).length);

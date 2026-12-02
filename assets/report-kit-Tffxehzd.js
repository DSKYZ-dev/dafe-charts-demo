(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const l of e)if(l.type==="childList")for(const s of l.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&o(s)}).observe(document,{childList:!0,subtree:!0});function a(e){const l={};return e.integrity&&(l.integrity=e.integrity),e.referrerPolicy&&(l.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?l.credentials="include":e.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function o(e){if(e.ep)return;e.ep=!0;const l=a(e);fetch(e.href,l)}})();function n(t){return String(t).replace(/[&<>"']/g,r=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[r]||r)}function N(t,r){if(!Number.isFinite(t))return"—";if(r==="pct")return`${t>=0?"+":""}${t.toFixed(2)}%`;if(r==="pp")return`${t>=0?"+":""}${t.toFixed(2)} pp`;if(r==="money")return`${t<0?"−":""}$${Math.abs(t).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}`;const a=Math.abs(t),o=a>=1e3?a.toLocaleString(void 0,{maximumFractionDigits:1}):a>=10?a.toFixed(2):a.toFixed(3);return`${t<0?"−":""}${o}`}function T(t,r,a=Math.abs(t)||1){const o=Math.abs(a)||Math.abs(t)||1,e=o/4,l=e>=1?0:e>=.1?1:e>=.01?2:e>=.001?3:4;if(r==="pct")return`${t>=0?"+":""}${t.toFixed(l)}%`;if(r==="pp")return`${t>=0?"+":""}${t.toFixed(l)} pp`;if(r==="money"){const s=Math.abs(t),h=t<0?"−":"";return s>=1e6?`${h}$${(s/1e6).toFixed(Math.min(3,Math.max(0,Math.ceil(-Math.log10(o/1e6))+1)))}M`:s>=1e3&&o>=1e3?`${h}$${(s/1e3).toFixed(Math.min(3,Math.max(0,Math.ceil(-Math.log10(o/1e3))+1)))}k`:`${h}$${s.toLocaleString(void 0,{minimumFractionDigits:l,maximumFractionDigits:l})}`}return t.toFixed(l)}function ot(t,r,a){return T(t,"money",a-r)}function I(t,r){const a=t.filter(Number.isFinite),o=Number.isFinite(r)?[r]:[];let e=Math.min(...o,...a),l=Math.max(...o,...a);(!Number.isFinite(e)||!Number.isFinite(l))&&(e=-1,l=1),l===e&&(l=e+Math.max(1,Math.abs(e)*.25),e-=Math.max(1,Math.abs(e)*.25));const s=(l-e)*.08;return{lo:e-s,hi:l+s}}function Y(t,r,a){let o="",e=!1;for(let l=0;l<t.length;l++){const s=t[l];if(s===null||!Number.isFinite(s)){e=!1;continue}o+=`${e?"L":"M"}${r(l).toFixed(2)},${a(s).toFixed(2)}`,e=!0}return o}function B(t,r){const e={l:60,r:18,t:18,b:34},l=760-e.l-e.r,s=300-e.t-e.b,h=t.series.flatMap(i=>i.values).filter(i=>i!==null&&Number.isFinite(i)),{lo:p,hi:y}=I(h,t.baseline),x=Math.max(2,...t.series.map(i=>i.values.length)),$=i=>e.l+i/Math.max(1,x-1)*l,c=i=>e.t+(y-i)/(y-p)*s,u=c(0);let d="";for(let i=0;i<=4;i++){const b=p+(y-p)*(i/4),F=c(b);d+=`<line x1="${e.l}" y1="${F.toFixed(1)}" x2="${760-e.r}" y2="${F.toFixed(1)}" class="grid"/>`,d+=`<text x="${e.l-8}" y="${(F+3).toFixed(1)}" class="axis" text-anchor="end">${n(T(b,t.format,y-p))}</text>`}const f=p<0&&y>0?`<line x1="${e.l}" y1="${u.toFixed(1)}" x2="${760-e.r}" y2="${u.toFixed(1)}" class="zero"/>`:"",m=i=>`lg-${r}-${i}`,w=t.series.map((i,b)=>i.fill?`<linearGradient id="${m(b)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${n(i.accent)}" stop-opacity=".30"/><stop offset="100%" stop-color="${n(i.accent)}" stop-opacity="0"/></linearGradient>`:"").join(""),g=t.series.map((i,b)=>{if(!i.fill)return"";const F=Y(i.values,$,c);return F?`<path d="${F}L${$(i.values.length-1).toFixed(2)},${u.toFixed(2)}L${$(0).toFixed(2)},${u.toFixed(2)}Z" fill="url(#${m(b)})"/>`:""}).join(""),M=t.series.map(i=>`<path d="${Y(i.values,$,c)}" fill="none" stroke="${n(i.accent)}" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"${i.dashed?' stroke-dasharray="5 4"':""}/>`).join(""),k=t.series.map(i=>{let b=-1;for(let v=i.values.length-1;v>=0;v--)if(i.values[v]!==null&&Number.isFinite(i.values[v])){b=v;break}if(b<0)return null;const F=i.values[b];return{last:b,v:F,accent:i.accent,x:$(b),y:c(F),ly:c(F)-7,rightEdge:$(b)>760-e.r-56}}).filter(i=>i!==null).sort((i,b)=>i.ly-b.ly);let j=e.t+9;for(const i of k)i.ly=Math.max(i.ly,j),j=i.ly+11;let L=e.t+s-2;for(let i=k.length-1;i>=0;i--)k[i].ly=Math.min(k[i].ly,L),L=k[i].ly-11;const W=k.map(i=>`<circle cx="${i.x.toFixed(1)}" cy="${i.y.toFixed(1)}" r="3.2" fill="${n(i.accent)}"/><line x1="${i.x.toFixed(1)}" y1="${(i.y-2).toFixed(1)}" x2="${(i.x+(i.rightEdge?-5:5)).toFixed(1)}" y2="${(i.ly+2).toFixed(1)}" stroke="${n(i.accent)}" stroke-opacity=".35"/><text x="${(i.rightEdge?i.x-8:i.x+8).toFixed(1)}" y="${i.ly.toFixed(1)}" text-anchor="${i.rightEdge?"end":"start"}" class="endlabel" fill="${n(i.accent)}">${n(N(i.v,t.format))}</text>`).join(""),E=t.xLabels??["start","","end"],H=[0,.5,1].map((i,b)=>`<text x="${(e.l+i*l).toFixed(1)}" y="288" class="axis" text-anchor="${b===0?"start":b===2?"end":"middle"}">${n(E[b]??"")}</text>`).join("");return`<svg viewBox="0 0 760 300" role="img" class="chart">
    <defs>${w}</defs>${d}${f}${g}${M}${W}${H}
  </svg>`}function P(t){if(t.horizontal??t.bars.length>6){const g={l:200,r:74,t:8,b:8},M=t.bars.map(v=>v.label.length>34?`${v.label.slice(0,33)}…`:v.label),k=Math.max(6,...M.map(v=>v.length));g.l=Math.max(64,Math.min(238,Math.round(k*5.8+24)));const j=g.l+10,L=Math.max(120,t.bars.length*26+g.t+g.b),W=760-j-g.r,E=Math.max(1e-9,...t.bars.map(v=>Math.abs(v.value))),H=t.bars.some(v=>v.value<0),i=j+(H?W*.5:0),b=(H?W*.5-2:W-2)/E,F=t.bars.map((v,O)=>{const C=g.t+O*26,z=Math.max(1,Math.abs(v.value)*b),R=v.value<0?i-z:i,A=v.accent??(v.value>=0?"#2dffb3":"#ff6b8b");return`<text x="${g.l-4}" y="${C+26/2+3}" class="rowlabel" text-anchor="end">${n(M[O])}</text><rect x="${R.toFixed(1)}" y="${C+6}" width="${z.toFixed(1)}" height="14" rx="2" fill="${n(A)}" fill-opacity=".82"/><text x="${(760-g.r+6).toFixed(1)}" y="${C+26/2+3}" class="value" fill="${n(A)}">${n(N(v.value,t.format))}</text>`}).join("");return`<svg viewBox="0 0 760 ${L}" role="img" class="chart"><line x1="${i.toFixed(1)}" y1="${g.t}" x2="${i.toFixed(1)}" y2="${L-g.b}" class="zero"/>${F}</svg>`}const a=760,o=280,e={l:58,r:14,t:22,b:48},l=a-e.l-e.r,s=o-e.t-e.b,h=t.bars.map(m=>m.value).concat(t.baseline??0),{lo:p,hi:y}=I(h,t.baseline),x=m=>e.t+(y-m)/(y-p)*s,$=l/Math.max(1,t.bars.length),c=Math.min(54,$*.58),u=x(0);let d="";for(let m=0;m<=4;m++){const w=p+(y-p)*(m/4),g=x(w);d+=`<line x1="${e.l}" y1="${g.toFixed(1)}" x2="${a-e.r}" y2="${g.toFixed(1)}" class="grid"/><text x="${e.l-8}" y="${(g+3).toFixed(1)}" class="axis" text-anchor="end">${n(T(w,t.format,y-p))}</text>`}const f=t.bars.map((m,w)=>{const g=e.l+$*w+($-c)/2,M=Math.min(x(m.value),u),k=Math.max(1,Math.abs(x(m.value)-u)),j=m.accent??(m.value>=0?"#2dffb3":"#ff6b8b"),L=w===0?"start":w===t.bars.length-1?"end":"middle",W=w===0?e.l+1:w===t.bars.length-1?a-e.r-1:g+c/2;return`<rect x="${g.toFixed(1)}" y="${M.toFixed(1)}" width="${c.toFixed(1)}" height="${k.toFixed(1)}" rx="2" fill="${n(j)}" fill-opacity=".82"/><text x="${(g+c/2).toFixed(1)}" y="${(m.value>=0?M-6:M+k+14).toFixed(1)}" class="value" text-anchor="middle" fill="${n(j)}">${n(N(m.value,t.format))}</text><text x="${W.toFixed(1)}" y="${o-24}" class="rowlabel" text-anchor="${L}">${n(m.label.slice(0,14))}</text>`}).join("");return`<svg viewBox="0 0 ${a} ${o}" role="img" class="chart">${d}<line x1="${e.l}" y1="${u.toFixed(1)}" x2="${a-e.r}" y2="${u.toFixed(1)}" class="zero"/>${f}</svg>`}function U(t){const o={l:44,r:14,t:t.marker?50:24,b:42},e=760-o.l-o.r,l=280-o.t-o.b,s=Math.max(1,...t.bins.map(d=>d.count)),h=e/Math.max(1,t.bins.length),p=Math.min(52,h*.7),y=t.accent??"#7ce8ff";let x="";const $=Math.min(s,4);for(let d=0;d<=$;d++){const f=Math.round(s*d/$),m=o.t+l-f/s*l;x+=`<line x1="${o.l}" y1="${m.toFixed(1)}" x2="${760-o.r}" y2="${m.toFixed(1)}" class="grid"/><text x="${o.l-8}" y="${(m+3).toFixed(1)}" class="axis" text-anchor="end">${f}</text>`}const c=t.bins.map((d,f)=>{const m=d.count/s*l,w=o.l+h*f+(h-p)/2,g=d.count===s&&d.count>0?y:"rgba(124,232,255,.42)",M=f===0?"start":f===t.bins.length-1?"end":"middle",k=f===0?o.l:f===t.bins.length-1?760-o.r:w+p/2;return`<rect x="${w.toFixed(1)}" y="${(o.t+l-m).toFixed(1)}" width="${p.toFixed(1)}" height="${Math.max(1,m).toFixed(1)}" rx="2" fill="${n(g)}"/>`+(d.count>0?`<text x="${(w+p/2).toFixed(1)}" y="${(o.t+l-m-5).toFixed(1)}" class="value" text-anchor="middle">${d.count}</text>`:"")+`<text x="${k.toFixed(1)}" y="258" class="axis" text-anchor="${M}">${n(d.label)}</text>`}).join(""),u=t.marker&&t.marker.index>=0&&t.marker.index<t.bins.length?(()=>{const d=o.l+h*t.marker.index+h/2,f=o.t-16,m=Math.min(760-o.r-4,Math.max(o.l+2,d+5)),w=m>760/2?"end":"start",g=w==="end"?m-10:m;return`<line x1="${d.toFixed(1)}" y1="${o.t}" x2="${d.toFixed(1)}" y2="${o.t+l}" stroke="#ffd43b" stroke-width="1.4" stroke-dasharray="3 3"/><text x="${g.toFixed(1)}" y="${f}" text-anchor="${w}" class="endlabel" fill="#ffd43b">${n(t.marker.label)}</text>`})():"";return`<svg viewBox="0 0 760 280" role="img" class="chart">${x}${c}${u}</svg>`}function q(t){const a={l:8,r:8,t:10},o=760-a.l-a.r,e=t.parts.reduce((x,$)=>x+Math.max(0,$.value),0);if(e<=0)return`<svg viewBox="0 0 760 90" class="chart"><text x="${760/2}" y="48" class="axis" text-anchor="middle">No composition data</text></svg>`;let l=a.l;const s=t.parts.map(x=>{const $=Math.max(0,x.value)/e*o,c=`<rect x="${l.toFixed(1)}" y="${a.t}" width="${Math.max(.5,$).toFixed(1)}" height="26" rx="3" fill="${n(x.accent)}" fill-opacity=".88"/>`;return l+=$,c}).join(""),h=52+t.parts.length*22,p=Math.max(16,Math.floor(540/5.6)),y=t.parts.map((x,$)=>{const c=54+$*22,u=e>0?Math.max(0,x.value)/e*100:0,d=x.label.length>p?`${x.label.slice(0,p-1)}…`:x.label;return`<rect x="${a.l}" y="${c-9}" width="8" height="8" rx="2" fill="${n(x.accent)}"/><text x="${a.l+14}" y="${c}" class="rowlabel">${n(d)}</text><text x="${760-a.r}" y="${c}" class="value" text-anchor="end">${n(String(x.value))} · ${u.toFixed(1)}%</text>`}).join("");return`<svg viewBox="0 0 760 ${h}" role="img" class="chart">${s}${y}</svg>`}function G(t){const l=680/Math.max(1,t.bars.length),s=13,h=t.bars.map((p,y)=>{const x=Math.max(0,Math.min(1,p.normalized)),$=14+x*184,c=40+l*y+l*.22,u=Math.min(40,l*.5),d=226-$,f=p.accent??(x>=.5?"#2dffb3":"#ff6b8b"),m=p.label.length>15?`${p.label.slice(0,14)}…`:p.label;return`<polygon points="${c},${d} ${c+s},${d-s} ${c+u+s},${d-s} ${c+u},${d}" fill="${n(f)}" fill-opacity=".40"/><polygon points="${c+u},${d} ${c+u+s},${d-s} ${c+u+s},${226-s} ${c+u},226" fill="${n(f)}" fill-opacity=".22"/><rect x="${c}" y="${d.toFixed(1)}" width="${u}" height="${$.toFixed(1)}" fill="${n(f)}" fill-opacity=".82"/><rect x="${c}" y="${(d-3).toFixed(1)}" width="${u}" height="3" fill="${n(f)}"/><text x="${(c+u/2+s/2).toFixed(1)}" y="${(d-s-8).toFixed(1)}" class="value" text-anchor="middle" fill="${n(f)}">${n(p.value)}</text><text x="${(c+u/2+s/2).toFixed(1)}" y="250" class="axis" text-anchor="middle">${n(m)}</text>`}).join("");return`<svg viewBox="0 0 760 280" role="img" class="chart">
    <line x1="28" y1="226" x2="740" y2="226" class="zero"/>
    <line x1="28" y1="${226-s}" x2="740" y2="${226-s}" class="grid"/>
    ${h}
  </svg>`}function J(t,r){const a=t.kind==="line"?`<div class="legend">${t.series.map(e=>`<span><i style="background:${n(e.accent)}"></i>${n(e.name)}</span>`).join("")}</div>`:"",o=t.kind==="line"?B(t,r):t.kind==="bars"?P(t):t.kind==="histogram"?U(t):t.kind==="composition"?q(t):G(t);return`<figure class="visual wide">
    <figcaption><b>${n(t.title)}</b>${t.subtitle?`<span>${n(t.subtitle)}</span>`:""}</figcaption>
    ${a}
    ${o}
    ${t.note?`<p class="vnote">${n(t.note)}</p>`:""}
  </figure>`}function X(t){const r=t.accent??"#7ce8ff",a=t.score!==void 0&&Number.isFinite(t.score)?`<div class="gauge"><i style="width:${(Math.max(0,Math.min(1,t.score))*100).toFixed(1)}%;background:${n(r)}"></i></div>`+(t.scoreLabel?`<div class="gaugelabel">${n(t.scoreLabel)}</div>`:""):"";return`<div class="metric">
    <div class="label">${n(t.label)}</div>
    <div class="value" style="color:${n(r)}">${n(t.value)}</div>
    ${t.detail?`<div class="detail">${n(t.detail)}</div>`:""}
    ${a}
  </div>`}function _(t){const r=t.label??{danger:"RISK",warn:"WATCH",good:"GOOD",info:"INFO"}[t.severity]??"INFO";return`<div class="review-line ${t.severity}"><b>${n(r)}</b>${n(t.text)}</div>`}function K(t,r){if(t.kind==="metrics")return`<section class="block"><h2>${n(t.title)}</h2>
      <div class="metrics">${t.metrics.map(X).join("")}</div>
      ${t.note?`<p class="source">${n(t.note)}</p>`:""}</section>`;if(t.kind==="visuals")return`<section class="block">${t.title?`<h2>${n(t.title)}</h2>`:""}
      <div class="visuals">${t.charts.map(a=>J(a,r())).join("")}</div>
      ${t.note?`<p class="source">${n(t.note)}</p>`:""}</section>`;if(t.kind==="table"){const a=t.columns.map((e,l)=>`<th class="${t.align?.[l]==="right"?"right":""}">${n(e)}</th>`).join(""),o=t.rows.length?t.rows.map((e,l)=>`<tr>${e.map((s,h)=>{const p=t.tone?.[l]?.[h]??"";return`<td class="${p==="up"?"up":p==="down"?"down":""}${t.align?.[h]==="right"?" right":""}">${n(s)}</td>`}).join("")}</tr>`).join(""):`<tr><td colspan="${t.columns.length}" class="empty">${n(t.empty??"No rows.")}</td></tr>`;return`<section class="block"><h2>${n(t.title)}${t.subtitle?`<em>${n(t.subtitle)}</em>`:""}</h2>
      <div class="table-wrap"><table><thead><tr>${a}</tr></thead><tbody>${o}</tbody></table></div>
      ${t.note?`<p class="source">${n(t.note)}</p>`:""}</section>`}return t.kind==="callouts"?`<section class="block"><h2>${n(t.title)}</h2>
      ${t.items.length?t.items.map(_).join(""):'<p class="empty">Nothing flagged.</p>'}
      ${t.note?`<p class="source">${n(t.note)}</p>`:""}</section>`:t.kind==="list"?`<section class="block"><h2>${n(t.title)}</h2>
      ${t.items.length?`<ul>${t.items.map(a=>`<li>${n(a)}</li>`).join("")}</ul>`:'<p class="empty">None recorded.</p>'}
      ${t.note?`<p class="source">${n(t.note)}</p>`:""}</section>`:`<section class="block"><h2>${n(t.title)}</h2>
    <div class="${t.mono?"mono-text":"review"}">${n(t.text)}</div>
    ${t.note?`<p class="source">${n(t.note)}</p>`:""}</section>`}function Z(t){const r=t.meta.map(e=>`<div>${n(e.label)} · ${n(e.value)}</div>`).join("");let a=0;const o=()=>`c${++a}`;return`<!doctype html>
<html lang="en"><head><meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${n(t.kicker)} — ${n(t.title)}</title>
<style>
  @page { size: A4; margin: 13mm; }
  * { box-sizing: border-box; }
  body { margin:0; color:#dce8ff; font:13px/1.55 Inter, 'Segoe UI', system-ui, sans-serif;
    background:
      radial-gradient(140% 80% at 0% 0%, ${n(t.accent)}1c, transparent 62%),
      radial-gradient(120% 80% at 100% 0%, rgba(180,140,255,.10), transparent 60%),
      linear-gradient(170deg,#0e1326 0%,#070a16 70%); }
  .page { max-width:980px; margin:0 auto; padding:26px 30px 44px; }
  header { display:flex; align-items:flex-end; justify-content:space-between; gap:18px;
    padding-bottom:16px; border-bottom:1px solid ${n(t.accent)}44; }
  .brand { font:800 11px/1.2 Inter, sans-serif; letter-spacing:.26em; color:${n(t.accent)}; text-transform:uppercase; }
  h1 { margin:7px 0 3px; font:800 28px/1.12 Inter, sans-serif; letter-spacing:.01em; color:#f2f7ff; }
  .sub { color:rgba(200,224,255,.62); font:500 11px/1.5 ui-monospace, monospace; max-width:560px; }
  .stamp { text-align:right; color:rgba(200,224,255,.5); font:500 10px/1.5 ui-monospace, monospace; white-space:nowrap; }
  .stamp b { display:block; color:${n(t.accent)}; font-size:13px; }
  .stamp div { margin-top:2px; }
  h2 { display:flex; align-items:baseline; gap:10px; margin:0 0 10px;
    font:700 11px/1.2 ui-monospace, monospace; letter-spacing:.18em; text-transform:uppercase; color:${n(t.accent)}; }
  h2 em { font:500 9px/1.2 ui-monospace, monospace; letter-spacing:.04em; text-transform:none; color:rgba(200,224,255,.42); }
  .block { margin-top:24px; break-inside:auto; }
  .metric, .visual { break-inside:avoid; }
  .block > h2::after { content:''; }
  .metrics { display:grid; grid-template-columns:repeat(3,1fr); gap:8px; }
  .metric { padding:11px 12px; border:1px solid rgba(124,232,255,.15); border-radius:9px;
    background:linear-gradient(160deg, rgba(20,28,52,.72), rgba(8,10,22,.66)); }
  .metric .label { font:700 9px/1.2 ui-monospace, monospace; letter-spacing:.12em; text-transform:uppercase;
    color:rgba(200,224,255,.55); }
  .metric .value { margin-top:5px; font:700 20px/1.2 ui-monospace, monospace; text-shadow:0 0 18px currentColor; }
  .metric .detail { margin-top:3px; color:rgba(200,224,255,.45); font-size:10px; }
  .gauge { height:3px; margin-top:7px; border-radius:2px; background:rgba(124,232,255,.1); overflow:hidden; }
  .gauge i { display:block; height:100%; border-radius:2px; box-shadow:0 0 8px currentColor; }
  .gaugelabel { margin-top:3px; font:500 8px/1.3 ui-monospace, monospace; color:rgba(200,224,255,.35); letter-spacing:.05em; }
  .visuals { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
  .visual { margin:0; padding:11px 12px 8px; border:1px solid rgba(124,232,255,.14); border-radius:10px;
    background:linear-gradient(180deg, rgba(12,17,36,.66), rgba(7,9,20,.6)); break-inside:avoid; }
  .visual.wide { grid-column:1 / -1; }
  .visual figcaption { font:700 10px/1.3 ui-monospace, monospace; letter-spacing:.12em; text-transform:uppercase;
    color:#c8b6ff; margin-bottom:7px; }
  .visual figcaption span { color:rgba(200,224,255,.42); font-weight:500; letter-spacing:.03em; text-transform:none; margin-left:7px; }
  .legend { display:flex; flex-wrap:wrap; gap:12px; margin:0 0 4px; font:500 9px/1.3 ui-monospace, monospace; color:rgba(220,235,255,.7); }
  .legend span { display:inline-flex; align-items:center; gap:5px; }
  .legend i { width:14px; height:2px; border-radius:1px; }
  svg.chart { display:block; width:100%; height:auto; }
  .grid { stroke:rgba(124,232,255,.075); stroke-width:1; }
  .zero { stroke:rgba(255,255,255,.34); stroke-width:1; stroke-dasharray:3 3; }
  .axis { fill:rgba(180,212,255,.45); font:500 9px ui-monospace, monospace; }
  .rowlabel { fill:rgba(220,235,255,.78); font:600 9.5px ui-monospace, monospace; }
  .value { fill:#eaf2ff; font:700 9.5px ui-monospace, monospace; }
  .endlabel { font:700 9px ui-monospace, monospace; }
  .vnote { margin:5px 0 0; font:500 9px/1.5 ui-monospace, monospace; color:rgba(200,224,255,.42); }
  /* Wide report tables (the synthetic bar log is 12 columns) scroll inside
     their own frame on a phone instead of forcing the whole document sideways. */
  .table-wrap { width:100%; max-width:100%; overflow-x:auto; -webkit-overflow-scrolling:touch; }
  table { width:100%; border-collapse:collapse; font:500 10.5px/1.45 ui-monospace, monospace; }
  th { text-align:left; color:rgba(200,224,255,.6); font-size:9px; letter-spacing:.1em; text-transform:uppercase;
    padding:6px; border-bottom:1px solid rgba(124,232,255,.25); }
  td { padding:5px 6px; border-bottom:1px solid rgba(124,232,255,.07); overflow-wrap:anywhere; }
  /* Right-aligned report columns are numeric scores/returns. Wrapping
     +160.00% into two lines makes the value look like a different number. */
  .right { text-align:right; white-space:nowrap; }
  .up { color:#2dffb3; } .down { color:#ff6b8b; } .empty { color:rgba(200,224,255,.4); text-align:center; padding:14px; }
  .review { padding:12px 14px; border-left:2px solid ${n(t.accent)}; border-radius:0 9px 9px 0;
    background:${n(t.accent)}0d; white-space:pre-wrap; color:rgba(232,244,255,.86); }
  .mono-text { padding:10px 12px; border:1px solid rgba(124,232,255,.12); border-radius:8px;
    background:rgba(6,8,18,.55); white-space:pre-wrap; word-break:break-word;
    font:500 10px/1.55 ui-monospace, monospace; color:rgba(220,235,255,.8); }
  .review-line { padding:5px 9px; margin:4px 0; border-left:2px solid #7ce8ff; background:rgba(124,232,255,.05); border-radius:0 6px 6px 0; }
  .review-line.warn { border-left-color:#ffd43b; background:rgba(255,212,59,.06); }
  .review-line.danger { border-left-color:#ff6b8b; background:rgba(255,107,139,.06); }
  .review-line.good { border-left-color:#2dffb3; background:rgba(45,255,179,.05); }
  .review-line b { color:#7ce8ff; margin-right:7px; font-size:9px; letter-spacing:.08em; }
  .review-line.warn b { color:#ffd43b; } .review-line.danger b { color:#ff6b8b; } .review-line.good b { color:#2dffb3; }
  .source { color:rgba(200,224,255,.5); font:500 9.5px/1.5 ui-monospace, monospace; margin:7px 0 0; }
  ul { padding-left:20px; margin:4px 0; } li { margin:4px 0; color:rgba(232,244,255,.8); }
  footer { margin-top:32px; padding-top:12px; border-top:1px solid rgba(124,232,255,.16);
    color:rgba(200,224,255,.35); font:500 9px/1.5 ui-monospace, monospace; }
  @media (max-width:720px) { .metrics { grid-template-columns:repeat(2,1fr); } .visuals { grid-template-columns:1fr; } }
  @media print { body { background:#fff !important; color:#101a2e !important; }
    .table-wrap { overflow:visible !important; }
    .page { max-width:none; padding:0; }
    h1, .brand { color:#101a2e !important; }
    .metric { background:#f5f8ff !important; border-color:#c9d9ee !important; }
    .metric .value { color:#0b6fa8 !important; text-shadow:none !important; }
    .metric .label, .metric .detail, .sub, .stamp, th, .source, footer, .gaugelabel { color:#475a76 !important; }
    .visual { background:#fff !important; border-color:#c9d9ee !important; break-inside:avoid; }
    .visual figcaption, h2 { color:#0b6fa8 !important; }
    .axis, .rowlabel { fill:#475a76 !important; } .value { fill:#16243c !important; }
    .grid { stroke:#d8e3f0 !important; } .zero { stroke:#8fa8c4 !important; }
    td, .review, li, .mono-text { color:#16243c !important; }
    .mono-text { background:#f7f9fd !important; }
    .up { color:#087a4f !important; } .down { color:#a3123a !important; }
    .review-line { border-left-color:#0b6fa8 !important; background:#f4f8fd !important; }
    .review-line.warn { border-left-color:#9a6b00 !important; } .review-line.danger { border-left-color:#a3123a !important; }
    .review-line b { color:#0b6fa8 !important; }
    .legend { color:#475a76 !important; }
  }
</style></head>
<body><div class="page">
  <header>
    <div>
      <div class="brand">${n(t.kicker)}</div>
      <h1>${n(t.title)}</h1>
      <div class="sub">${n(t.subtitle)}</div>
    </div>
    <div class="stamp"><div>GENERATED</div><b>${n(t.generatedAt)}</b>${r}</div>
  </header>
  ${t.sections.map(e=>K(e,o)).join("")}
  <footer>${n(t.footer??"DAFE Charts · offline-first trading terminal · this report is informational, not financial advice. Past performance does not predict future results.")}</footer>
</div></body></html>`}function V(t){return`${`${t.kicker} ${t.title}`.replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,70)}-${new Date().toISOString().slice(0,10)}`}function D(t,r,a){const o=new Blob([r],{type:a}),e=URL.createObjectURL(o),l=document.createElement("a");l.href=e,l.download=t,document.body.appendChild(l),l.click(),l.remove(),window.setTimeout(()=>URL.revokeObjectURL(e),1e3)}function Q(t){return JSON.stringify({kicker:t.kicker,title:t.title,subtitle:t.subtitle,generatedAt:t.generatedAt,meta:t.meta,data:t.data??null,sections:t.sections},null,2)}function S(t,r){const a=V(t);if(r==="json"){D(`${a}.json`,Q(t),"application/json");return}const o=Z(t);if(r==="html"){D(`${a}.html`,o,"text/html");return}const e=window.open("","_blank");if(!e){D(`${a}.html`,o,"text/html");return}e.document.open(),e.document.write(o),e.document.close(),e.focus(),window.setTimeout(()=>{try{e.print()}catch{}},350)}function tt(t){const r=[`${t.kicker} — ${t.title}`,t.subtitle,`Generated ${t.generatedAt}`,""];for(const a of t.meta)r.push(`${a.label}: ${a.value}`);for(const a of t.sections)r.push("",(a.title??"VISUALS").toUpperCase()),a.kind==="metrics"?a.metrics.forEach(o=>r.push(`• ${o.label}: ${o.value}${o.detail?` (${o.detail})`:""}`)):a.kind==="visuals"?a.charts.forEach(o=>{r.push(`• ${o.title}${o.subtitle?` — ${o.subtitle}`:""}`),o.kind==="line"?o.series.forEach(e=>r.push(`  ${e.name}: ${e.values.filter(l=>l!==null&&Number.isFinite(l)).slice(-1)[0]??"—"}`)):o.kind==="bars"?o.bars.forEach(e=>r.push(`  ${e.label}: ${N(e.value,o.format)}`)):o.kind==="histogram"?o.bins.forEach(e=>r.push(`  ${e.label}: ${e.count}`)):o.kind==="composition"?o.parts.forEach(e=>r.push(`  ${e.label}: ${e.value}`)):o.kind==="prism"&&o.bars.forEach(e=>r.push(`  ${e.label}: ${e.value}`))}):a.kind==="table"?a.rows.length?(r.push(a.columns.join(" · ")),a.rows.slice(0,20).forEach(o=>r.push(o.join(" · "))),a.rows.length>20&&r.push(`… ${a.rows.length-20} more rows in the downloaded report.`)):r.push(a.empty??"No rows."):a.kind==="callouts"?a.items.forEach(o=>r.push(`[${(o.label??o.severity).toUpperCase()}] ${o.text}`)):a.kind==="list"?a.items.forEach(o=>r.push(`• ${o}`)):r.push(a.text),a.note&&r.push(a.note);return r.push("",t.footer??"This report is informational, not financial advice."),r.join(`
`)}function et(t,r=""){const a=`${t.kicker.replace(/\s+/g," ")} — ${t.title} — ${t.generatedAt}`,o=String(r||"").replace(/[\s<>]/g,""),e=6e3,l=tt(t),s=l.length>e?`${l.slice(0,e)}

[Email body truncated at ${e.toLocaleString()} characters. Download the HTML/PDF or attach the support bundle for the complete report.]`:l,h=`mailto:${o}?subject=${encodeURIComponent(a)}&body=${encodeURIComponent(s)}`;window.location.href=h}function at(t,r){const a=document.createElement("div");a.className="ana-toolbar";const o=(c,u,d)=>{const f=document.createElement("button");return f.type="button",f.className=`ana-btn${d?" primary":""}`,f.textContent=c,f.title=u,a.appendChild(f),f},e=o("⬇ Download PDF","Opens the print dialog — choose “Save as PDF”",!0),l=o("⬇ HTML","Download a self-contained HTML report with vector charts and every table",!1),s=o("⬇ JSON","Download the same snapshot as structured data",!1),h=o("✉ Email report","Open your mail client with the full text report prefilled",!1);t.appendChild(a);const p=document.createElement("div");p.className="ana-note",p.textContent=r.note??"PDF, HTML, JSON and email all render the same report model from the current session: every metric, the vector visuals, the findings and the detail table — never a screenshot.",t.appendChild(p);let y=0;const x=()=>r.disabled?.()?(p.textContent="Run the panel first — a report is only generated from real results.",p.style.color="#ffb864",null):(p.style.color="",r.build()),$=(c,u)=>{const d=c.textContent??"";c.textContent=u,window.clearTimeout(y),y=window.setTimeout(()=>{c.textContent=d},1600)};e.onclick=()=>{const c=x();c&&S(c,"pdf")},l.onclick=()=>{const c=x();c&&(S(c,"html"),$(l,"✓ HTML"))},s.onclick=()=>{const c=x();c&&(S(c,"json"),$(s,"✓ JSON"))},h.onclick=()=>{const c=x();c&&et(c,r.emailTo??"")}}export{ot as a,Z as b,at as m};

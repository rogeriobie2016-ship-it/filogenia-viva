// Rodada 9: ninho clicável no rodapé de cada slide (enxame cobre a tela e avança), borboletas no slide da citação,
// e o jogo embutido passa a carregar do endereço público quando a página não está no GitHub Pages.
// Uso: node _build/patch8.mjs index.html   (depois de patch7.mjs)
import fs from 'node:fs';
const f = process.argv[2];
let h = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (!h.includes(a)) { console.log('NAO ACHEI:', a.slice(0, 70)); return; } h = h.replace(a, () => b); };

// fora do Pages (prévia local, arquivo aberto do disco) os caminhos absolutos do site quebram: usar o endereço público
rep("const GAME_URL='../index.html#jogo';", "const GAME_URL=/github\\.io$/.test(location.hostname)?'../index.html#jogo':'https://rogeriobie2016-ship-it.github.io/filogenia-viva/#jogo';");

// asas coloridas (borboleta) no desenho genérico de inseto
rep("function bicho(S,p,cor,detc){const o=el('g',{class:'wasp'},p),g=el('g',{class:'bd'},o);", "function bicho(S,p,cor,detc){const o=el('g',{class:'wasp'},p),g=el('g',{class:'bd'},o),wc=S.wc?S.wc[Math.random()*S.wc.length|0]:'#f3ebd9';");
rep("for(const d of [S.wf,S.wh])el('path',{d,fill:'#f3ebd9','fill-opacity':.8,stroke:'#16130e','stroke-width':1.6},w)", "for(const d of [S.wf,S.wh])el('path',{d,fill:wc,'fill-opacity':S.wc?.96:.8,stroke:'#16130e','stroke-width':1.6},w)");
rep("sv.id='enx';", "sv.id='enx';if(S.wc)sv.setAttribute('class','bf');");

const BF = {
  head: 'M0,-52 C6,-52 9,-48 9,-43 C9,-38 5,-35 0,-35 C-5,-35 -9,-38 -9,-43 C-9,-48 -6,-52 0,-52Z',
  parts: ['M0,-35 C6,-35 8,-28 8,-20 C8,-12 6,-6 0,-6 C-6,-6 -8,-12 -8,-20 C-8,-28 -6,-35 0,-35Z', 'M0,-6 C5,-6 6,4 6,16 C6,32 3,46 0,50 C-3,46 -6,32 -6,16 C-6,4 -5,-6 0,-6Z'],
  det: 'M-5,6 Q0,8 5,6 M-5,18 Q0,20 5,18 M-4,30 Q0,32 4,30',
  ant: 'M3,-50 C8,-64 14,-74 24,-80',
  legs: [],
  wf: 'M6,-28 C24,-62 70,-84 96,-70 C108,-62 104,-36 90,-20 C70,-2 30,-6 6,-14Z',
  wh: 'M6,-12 C30,-8 66,-2 78,20 C86,40 70,58 52,56 C34,54 14,26 6,2Z',
  wc: ['#e2a22b', '#a63a22', '#3f78a8', '#f3ebd9']
};
const T = 'stroke="#16130e" stroke-width="3" stroke-linejoin="round"', L = 'fill="none" stroke="#16130e" stroke-width="2.2" stroke-linecap="round"';
const GALHO = '<path d="M8 14 C40 6 110 18 152 8" fill="none" stroke="#8a7753" stroke-width="8" stroke-linecap="round"/>';
const ART = {
  v: GALHO + `<path d="M80 13 C58 18 46 38 48 60 C50 84 64 100 80 103 C96 100 110 84 112 60 C114 38 102 18 80 13Z" fill="#c7b594" ${T}/><path d="M51 44 Q80 54 109 44 M49 64 Q80 76 111 64 M56 84 Q80 94 104 84" fill="none" stroke="#8a7753" stroke-width="3" stroke-linecap="round"/><ellipse cx="80" cy="96" rx="8" ry="4" fill="#16130e"/>`,
  a: GALHO + `<path d="M80 13 C52 16 38 36 38 58 C38 84 58 102 80 102 C102 102 122 84 122 58 C122 36 108 16 80 13Z" fill="#ecc16f" ${T}/><path d="M44 40 Q80 50 116 40 M38 60 Q80 72 122 60 M44 80 Q80 92 116 80" ${L}/><ellipse cx="80" cy="91" rx="9" ry="6" fill="#16130e"/>`,
  f: `<path d="M6 102 C30 101 46 54 68 42 C76 38 84 38 92 42 C114 54 130 101 154 102Z" fill="#c7b594" ${T}/><path d="M50 82 q10 -5 20 0 M84 68 q12 -5 24 0 M62 94 q14 -5 28 0 M72 56 q8 -4 16 0" fill="none" stroke="#8a7753" stroke-width="3" stroke-linecap="round"/><ellipse cx="80" cy="44" rx="9" ry="4" fill="#16130e"/>`,
  b: GALHO + `<path transform="translate(112 12) rotate(28) scale(.5)" d="M0 0C14-26 52-34 84-18C58 6 22 10 0 0Z" fill="#2f6a4b" stroke="#16130e" stroke-width="3"/><path d="M80 12 V24" stroke="#16130e" stroke-width="2"/><path d="M80 22 C70 26 66 42 68 60 C70 80 76 96 80 102 C84 96 90 80 92 60 C94 42 90 26 80 22Z" fill="#2f6a4b" ${T}/><path d="M69 58 Q80 63 91 58 M71 72 Q80 77 89 72 M74 86 Q80 90 86 86" ${L}/><circle cx="75" cy="41" r="2.4" fill="#e2a22b"/><circle cx="85" cy="41" r="2.4" fill="#e2a22b"/><circle cx="80" cy="34" r="2.4" fill="#e2a22b"/>`
};

{
  const m = "{const cp=$('copa'),LF=", i = h.indexOf(m);
  if (i < 0) console.log('NAO ACHEI ponto de injecao');
  h = h.slice(0, i) + `const BF=${JSON.stringify(BF)};
{const ART=${JSON.stringify(ART)},
 TIPO={v:['clique','no ninho',WSP,'#16130e','#e2a22b','#e2a22b',[[30,52,-40,.22],[130,74,62,.2]]],
  f:['clique','no formigueiro',FM,'#a63a22','#16130e','#f3ebd9',[[24,90,68,.2],[134,88,-70,.18]]],
  a:['clique','na colmeia',AB,'#e2a22b','#16130e','#23513a',[[22,48,-52,.22],[136,36,42,.2]]],
  b:['clique','na crisálida',BF,'#16130e','#e2a22b','#23513a',[[128,62,24,.3],[34,44,-30,.2]]]},
 MAPA={2:'v',3:'f',4:'a',5:'v',6:'f',7:'a',8:'v',9:'f',10:'a',11:'v',12:'b'};
 document.querySelectorAll('section.sl').forEach((s,i)=>{const k=MAPA[i];if(!k)return;const A=TIPO[k],nome=A[0]+' '+A[1];
  s.insertAdjacentHTML('beforeend','<svg class="abs toca portal" style="left:800px;top:962px;width:320px;height:112px" viewBox="0 0 320 112" role="button" tabindex="0" aria-label="'+nome+' para ir ao próximo slide"><title>'+nome+'</title>'+ART[k]+'<g class="pb"></g><text x="164" y="60">'+A[0]+'</text><text x="164" y="80">'+A[1]+'</text></svg>');
  const p=s.lastElementChild,pb=p.querySelector('.pb');
  A[6].forEach(a=>bicho(A[2],pb,A[3],A[4]).setAttribute('transform','translate('+a[0]+' '+a[1]+') rotate('+a[2]+') scale('+a[3]+')'));
  const vai=e=>{e.stopPropagation();enxame(A[2],A[3],A[4],A[5],880,1020,()=>{if(cur===i)go(i+1,0)})};
  p.addEventListener('click',vai);p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();vai(e)}})})}
` + h.slice(i);
  const ci = h.lastIndexOf('</style>');
  h = h.slice(0, ci) + `.portal{transform-origin:25% 8%;transition:transform .25s ease}
.portal:hover,.portal:focus-visible{transform:rotate(-4deg) scale(1.08)}
.portal text,.cit svg.portal text{font:500 13px var(--f-mono);letter-spacing:.08em;text-transform:uppercase;fill:var(--terra-txt)}
#enx.bf .wg{animation-duration:.2s}
` + h.slice(ci);
}
if (/[—–]/.test(h)) console.log('AVISO: travessao');
fs.writeFileSync(f, h);
let ok = true; for (const m of h.matchAll(/<script>([\s\S]*?)<\/script>/g)) { try { new Function(m[1]); } catch (e) { ok = false; console.log('ERRO JS', e.message); } }
console.log(ok ? 'ok js' : 'falhou', h.length);

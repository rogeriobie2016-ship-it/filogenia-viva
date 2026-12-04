// Rodada 6: formigueiro e colmeia clicáveis no slide 2 (enxame cobre a tela e avança), imagem do Midiando.
// Uso: node _build/patch5.mjs index.html   (depois de patch4.mjs)
import fs from 'node:fs';
const f = process.argv[2];
let h = fs.readFileSync(f, 'utf8');
const cut = (ini, fim, novo) => { const i = h.indexOf(ini), j = h.indexOf(fim, i); if (i < 0 || j < 0) { console.log('NAO ACHEI:', ini.slice(0, 60)); return; } h = h.slice(0, i) + novo + h.slice(j); };

h = h.split('assets/ref-midiando.jpg').join('assets/ref-midiando.png');

// desenhos da formiga e da abelha: mesmos traços do site (src/lib/bichos.js)
const FM = {
  head: 'M0,-80 C12,-80 17,-72 16,-62 C15,-54 8,-49 0,-49 C-8,-49 -15,-54 -16,-62 C-17,-72 -12,-80 0,-80Z',
  parts: ['M0,-48 C8,-48 10,-42 9,-35 C8,-28 6,-24 6,-18 C6,-12 4,-8 0,-8 C-4,-8 -6,-12 -6,-18 C-6,-24 -8,-28 -9,-35 C-10,-42 -8,-48 0,-48Z', 'M0,-7 C3.6,-7 4.6,-4.5 4.6,-2 C4.6,1 3,3 0,3 C-3,3 -4.6,1 -4.6,-2 C-4.6,-4.5 -3.6,-7 0,-7Z', 'M0,4 C12,4 18,14 18,26 C18,40 10,50 0,52 C-10,50 -18,40 -18,26 C-18,14 -12,4 0,4Z'],
  det: 'M-8,-36 Q0,-33 8,-36 M-6,-20 Q0,-17 6,-20 M-17,18 Q0,24 17,18 M-17.4,31 Q0,37 17.4,31 M-12,43 Q0,48 12,43',
  ant: 'M6,-76 L23,-82 C29,-90 31,-98 29,-106',
  legs: ['M8,-42 L22,-52 L34,-68 L40,-80', 'M8,-30 L28,-28 L44,-10 L54,2', 'M6,-16 L26,-4 L40,24 L50,42']
};
const AB = {
  head: 'M0,-64 C10,-64 15,-60 15,-54 C15,-48 9,-45 0,-45 C-9,-45 -15,-48 -15,-54 C-15,-60 -10,-64 0,-64Z',
  parts: ['M0,-45 C13,-45 20,-37 20,-26 C20,-15 13,-8 0,-8 C-13,-8 -20,-15 -20,-26 C-20,-37 -13,-45 0,-45Z', 'M0,-8 C14,-8 23,4 23,20 C23,38 12,52 0,58 C-12,52 -23,38 -23,20 C-23,4 -14,-8 0,-8Z'],
  det: 'M-10,-33 Q0,-29 10,-33 M-20,6 Q0,13 20,6 M-22.6,20 Q0,27 22.6,20 M-19.5,34 Q0,41 19.5,34 M-11.5,46 Q0,52 11.5,46',
  ant: 'M4,-62 C7,-69 10,-72 14,-74 C20,-76 24,-82 25,-90',
  legs: ['M14,-38 L26,-48 L34,-60 L37,-68', 'M18,-24 L35,-17 L45,-1 L49,9', 'M14,-12 L31,3 L39,25 L43,39'],
  wf: 'M17,-33 C32,-45 58,-53 80,-49 C90,-47 92,-39 85,-34 C68,-23 40,-23 17,-29Z',
  wh: 'M16,-25 C31,-23 49,-21 61,-14 C66,-10 62,-6 56,-6 C41,-7 26,-15 16,-21Z'
};

cut('function voa(){', "$('capaNinho').addEventListener('click',voa);", `const FM=${JSON.stringify(FM)},AB=${JSON.stringify(AB)};
function bicho(S,p,cor,detc){const o=el('g',{class:'wasp'},p),g=el('g',{class:'bd'},o);
 for(const sx of [1,-1]){const hf=el('g',{transform:'scale('+sx+' 1)'},g);
  if(S.wf){const w=el('g',{class:'wg'},hf);for(const d of [S.wf,S.wh])el('path',{d,fill:'#f3ebd9','fill-opacity':.8,stroke:'#16130e','stroke-width':1.6},w)}
  S.legs.forEach(d=>el('path',{d,fill:'none',stroke:'#16130e','stroke-width':2.6,'stroke-linecap':'round','stroke-linejoin':'round'},hf));
  el('path',{d:S.ant,fill:'none',stroke:'#16130e','stroke-width':2.3,'stroke-linecap':'round'},hf)}
 el('path',{d:S.head,fill:cor},g);S.parts.forEach(d=>el('path',{d,fill:cor},g));el('path',{d:S.det,fill:'none',stroke:detc,'stroke-width':1.7},g);return o}
let enxOn=0;
function enxame(S,cor,detc,bgc,x0,y0,depois){if(enxOn)return;if(RM){depois();return}enxOn=1;buzz();
 const NS='http://www.w3.org/2000/svg',sv=document.createElementNS(NS,'svg');sv.setAttribute('viewBox','0 0 1920 1080');sv.id='enx';
 const bg=document.createElementNS(NS,'rect');bg.setAttribute('width',1920);bg.setAttribute('height',1080);bg.setAttribute('fill',bgc);bg.style.opacity=0;bg.style.transition='opacity .55s ease-in .5s';sv.appendChild(bg);
 $('stage').appendChild(sv);const ws=[];
 for(let k=0;k<120;k++){const r=Math.random()*360,w=bicho(S,sv,cor,detc);
  w.style.transform='translate('+x0+'px,'+y0+'px) rotate('+r+'deg) scale(.15)';
  w.style.transition='transform '+(.55+Math.random()*.6)+'s cubic-bezier(.3,0,.2,1) '+(Math.random()*.4)+'s';
  ws.push([w,-60+Math.random()*2040,-60+Math.random()*1200,r+(Math.random()*240-120),1+Math.random()*1.7])}
 sv.getBoundingClientRect();
 requestAnimationFrame(()=>requestAnimationFrame(()=>{bg.style.opacity=1;ws.forEach(a=>{a[0].style.transform='translate('+a[1]+'px,'+a[2]+'px) rotate('+a[3]+'deg) scale('+a[4]+')'})}));
 setTimeout(depois,1300);
 setTimeout(()=>{sv.style.transition='opacity .7s ease-out,transform .7s ease-in';sv.style.opacity=0;sv.style.transform='scale(1.35)'},1550);
 setTimeout(()=>{sv.remove();enxOn=0},2350)}
function voa(){enxame(WSP,'#16130e','#e2a22b','#e2a22b',1552,800,()=>{if(cur===0)next()})}
const poe=(S,id,cor,detc,L)=>L.forEach(a=>bicho(S,$(id),cor,detc).setAttribute('transform','translate('+a[0]+' '+a[1]+') rotate('+a[2]+') scale('+a[3]+')'));
poe(FM,'fmBugs','#a63a22','#16130e',[[70,112,62,.3],[318,108,-66,.28],[150,52,28,.22],[262,70,-150,.2]]);
poe(AB,'abBugs','#e2a22b','#16130e',[[70,70,-58,.34],[318,60,48,.36],[300,128,120,.28]]);
$('formigueiro').addEventListener('click',e=>{e.stopPropagation();enxame(FM,'#a63a22','#16130e','#f3ebd9',1205,902,()=>{if(cur===1)next()})});
$('colmeia').addEventListener('click',e=>{e.stopPropagation();enxame(AB,'#e2a22b','#16130e','#23513a',1665,972,()=>{if(cur===1)next()})});
{const cp=$('copa'),LF='M0 0C14-26 52-34 84-18C58 6 22 10 0 0Z',PAL=['#23513a','#23513a','#2f6a4b','#23513a','#e2a22b','#2f6a4b','#a63a22'];
 for(let k=58;k>=1;k--){const a=k*137.5,r=27*Math.sqrt(k),x=430+r*Math.cos(a*Math.PI/180),y=285+r*.82*Math.sin(a*Math.PI/180);
  const g=el('g',{transform:'translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+(a%360).toFixed(0)+') scale('+(1+((k*7)%5)/10)+')'},cp);
  el('path',{d:LF,class:'fo',fill:PAL[k%7],stroke:'#16130e','stroke-width':1.6,style:'animation-delay:-'+((k%9)/5).toFixed(2)+'s'},g)}
 let desf=0;
 const desfile=e=>{e.stopPropagation();if(desf||RM)return;desf=1;buzz();const sv=$('desfile');cp.classList.add('bal');
  for(let k=0;k<16;k++){const o=el('g',{},sv),b=el('g',{class:'fl'},o),i=el('g',{transform:'rotate(-90) scale(.34)'},b);bicho(FM,i,'#a63a22','#16130e');
   el('path',{d:LF,transform:'translate(-26 -6) rotate('+(-82+(k%4)*9)+') scale(.66)',fill:PAL[k%4],stroke:'#16130e','stroke-width':2},b);
   o.style.opacity=0;
   const an=o.animate([{transform:'translate(1490px,'+(956+(k%3)*9)+'px) scale(1)',opacity:1},{transform:'translate(345px,'+(968+(k%3)*6)+'px) scale(1)',opacity:1,offset:.92},{transform:'translate(221px,906px) scale(.3)',opacity:0}],{duration:7000,delay:k*420,easing:'linear',fill:'forwards'});
   an.onfinish=()=>{o.remove();if(k===15){desf=0;cp.classList.remove('bal')}}}};
 $('arvoreFim').addEventListener('click',desfile);$('formigueiroFim').addEventListener('click',desfile)}
`);
{
  const m = 'Próximos passos</h2>', i = h.indexOf(m);
  if (i < 0) console.log('NAO ACHEI h2 proximos passos'); else h = h.slice(0, i + m.length) + `
    <svg id="arvoreFim" class="abs" style="left:1060px;top:180px;width:800px;height:800px;cursor:pointer" viewBox="0 0 800 800" role="button" tabindex="0" aria-label="Árvore: clique para as formigas carregarem folhas até o formigueiro"><title>Clique na árvore ou no formigueiro</title>
      <path d="M250 772 H640" stroke="#16130e" stroke-width="3" stroke-linecap="round"/>
      <path d="M420 500 C380 460 350 430 320 380 M446 480 C490 440 520 410 548 372 M432 450 C430 400 432 370 430 330" fill="none" stroke="#16130e" stroke-width="20" stroke-linecap="round"/>
      <path d="M398 772 C416 660 404 560 414 440 L452 440 C456 560 458 660 476 772Z" fill="#8a7753" stroke="#16130e" stroke-width="3" stroke-linejoin="round"/>
      <path d="M420 500 C380 460 350 430 320 380 M446 480 C490 440 520 410 548 372 M432 450 C430 400 432 370 430 330" fill="none" stroke="#8a7753" stroke-width="14" stroke-linecap="round"/>
      <path d="M424 740 C428 680 424 620 430 560 M450 720 C446 660 446 600 440 520" fill="none" stroke="#16130e" stroke-width="1.6" opacity=".45" stroke-linecap="round"/>
      <g id="copa"></g>
      <text x="640" y="797" text-anchor="end">clique na árvore</text>
    </svg>
    <svg id="formigueiroFim" class="abs toca" style="left:74px;top:872px;width:300px;height:114px" viewBox="0 0 400 152" role="button" tabindex="0" aria-label="Formigueiro: clique para as formigas carregarem folhas"><title>Clique no formigueiro</title>
      <path d="M14 134 C70 132 112 58 168 38 C186 31 206 31 224 38 C280 58 322 132 386 134Z" fill="#c7b594" stroke="#16130e" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M118 100 q20 -8 40 0 M212 78 q25 -8 50 0 M150 122 q30 -8 60 0 M262 114 q20 -6 40 0 M176 58 q18 -6 36 0" fill="none" stroke="#8a7753" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="196" cy="42" rx="17" ry="6.5" fill="#16130e"/>
    </svg>
    <svg id="desfile" class="abs" style="left:0;top:0;width:1920px;height:1080px;pointer-events:none" viewBox="0 0 1920 1080" aria-hidden="true"></svg>` + h.slice(i + m.length);
  const ci = h.lastIndexOf('</style>');
  h = h.slice(0, ci) + `#arvoreFim text{font:500 15px var(--f-mono);letter-spacing:.08em;text-transform:uppercase;fill:var(--terra-txt)}
.fo{transform-box:fill-box;transform-origin:0 60%}
@keyframes sway{from{transform:rotate(-5deg)}to{transform:rotate(6deg)}}
.sl.on .fo{animation:sway 2.6s ease-in-out infinite alternate}
#arvoreFim:hover .fo,#copa.bal .fo{animation-duration:.5s}
@keyframes bob{from{transform:translateY(0)}to{transform:translateY(-3px)}}
.fl{animation:bob .22s ease-in-out infinite alternate}
` + h.slice(ci);
}

const tocas = `<svg id="formigueiro" class="abs toca" style="left:1010px;top:858px;width:400px;height:152px" viewBox="0 0 400 152" role="button" tabindex="0" aria-label="Formigueiro: clique para as formigas tomarem a tela"><title>Clique no formigueiro</title>
      <path d="M14 134 C70 132 112 58 168 38 C186 31 206 31 224 38 C280 58 322 132 386 134Z" fill="#c7b594" stroke="#16130e" stroke-width="3" stroke-linejoin="round"/>
      <path d="M118 100 q20 -8 40 0 M212 78 q25 -8 50 0 M150 122 q30 -8 60 0 M262 114 q20 -6 40 0 M176 58 q18 -6 36 0" fill="none" stroke="#8a7753" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="196" cy="42" rx="17" ry="6.5" fill="#16130e"/>
      <g id="fmBugs"></g>
      <text x="396" y="148" text-anchor="end">clique no formigueiro</text>
    </svg>
    <svg id="colmeia" class="abs toca" style="left:1470px;top:852px;width:390px;height:160px" viewBox="0 0 390 160" role="button" tabindex="0" aria-label="Colmeia: clique para as abelhas tomarem a tela"><title>Clique na colmeia</title>
      <path d="M60 14 C140 4 230 22 330 10" stroke="#7A6548" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M195 14 C150 18 128 46 128 78 C128 112 158 138 195 138 C232 138 262 112 262 78 C262 46 240 18 195 14Z" fill="#e2a22b" fill-opacity=".6" stroke="#16130e" stroke-width="3"/>
      <path d="M137 48 Q195 62 253 48 M129 76 Q195 92 261 76 M135 104 Q195 120 255 104 M156 126 Q195 135 234 126" fill="none" stroke="#16130e" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="195" cy="116" rx="12" ry="8" fill="#16130e"/>
      <g id="abBugs"></g>
      <text x="386" y="156" text-anchor="end">clique na colmeia</text>
    </svg>
    `;
{
  const m = '<p class="abs ref" style="left:1010px;top:806px;width:850px;font-size:18px">', i = h.indexOf(m);
  if (i < 0) console.log('NAO ACHEI legenda das pranchas'); else h = h.slice(0, i) + tocas + h.slice(i);
  const ci = h.lastIndexOf('</style>');
  h = h.slice(0, ci) + `.toca{cursor:pointer}
.toca text{font:500 15px var(--f-mono);letter-spacing:.08em;text-transform:uppercase;fill:var(--terra-txt)}
.toca:hover .wg{animation:flap .08s linear infinite alternate}
.toca:hover .wasp{filter:drop-shadow(0 0 0 transparent)}
.rc .th img[src$="ref-midiando.png"]{object-position:50% 22%}
` + h.slice(ci);
}
fs.writeFileSync(f, h);
let ok = true; for (const m of h.matchAll(/<script>([\s\S]*?)<\/script>/g)) { try { new Function(m[1]); } catch (e) { ok = false; console.log('ERRO JS', e.message); } }
console.log(ok ? 'ok js' : 'falhou', h.length);

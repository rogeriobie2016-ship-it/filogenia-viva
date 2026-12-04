import fs from 'node:fs';
const f=process.argv[2];let h=fs.readFileSync(f,'utf8');
const rep=(a,b,all)=>{if(!h.includes(a)){console.log('NAO ACHEI:',a.slice(0,60));return}h=all?h.split(a).join(b):h.replace(a,b)};
// CSS
const css=`
/* ===== rodada 3: sem faixa de baixo, capa com ninho e vespas, slide de mídias ===== */
#stage::after{display:none}
#foot{color:var(--tinta2);font-family:var(--f-mono);font-size:14px;letter-spacing:.05em;text-transform:uppercase;opacity:.75}
#dots span{background:rgba(22,19,14,.22)}#dots span.on{background:var(--tinta)}
#foot button{font-size:14px;padding:3px 12px;border-color:var(--tinta);background:var(--claro);color:var(--tinta)}
#foot button[aria-pressed=true]{background:var(--tinta);color:var(--claro)}
.sl::before{content:"Fig. " counter(sl,decimal-leading-zero) " / 12 · Filogenia Viva"}
.lede{font:400 46px/1.12 var(--f-display)!important;color:var(--tinta);margin-top:26px}
a{color:var(--terra-txt);text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:2px}
a:hover{background:var(--mel);color:var(--tinta)}
#capaNinho{cursor:pointer}
.wg{transform-box:fill-box;transform-origin:0% 60%}
@keyframes flap{from{transform:scaleX(1)}to{transform:scaleX(.3)}}
#capaNinho:hover .wg,.wasp.fly .wg{animation:flap .08s linear infinite alternate}
.wasp>g.bd{transition:transform 1s cubic-bezier(.5,0,.8,.4)}
.wasp.fly>g.bd{transform:translate(0,-520px)}
.ux{display:grid;grid-template-columns:1fr 1fr;gap:26px}
.ux div{background:var(--claro);border:2px solid var(--tinta);box-shadow:6px 6px 0 var(--mata);padding:16px 20px 18px;font-size:23px;line-height:1.28;cursor:pointer}
.ux div strong{display:block;font:400 42px/1 var(--f-display);margin:0 0 8px}
.ux div span{font:500 16px var(--f-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--terra-txt);display:block;margin-bottom:4px}
.midias li{margin-bottom:13px}
`;
{const k=h.indexOf('</style>');h=h.slice(0,k)+css+h.slice(k)}
// capa
rep('<span class="ref" style="font-size:26px">(ASU)</span>','<span class="ref" style="font-size:22px">(Arizona State University)</span>',true);
rep('<span class="ref" style="font-size:26px">(UFPA, MPEG, UC Davis)</span>','<span class="ref" style="font-size:22px">(UFPA, MPEG, UC Davis)</span>');
rep('<span class="ref" style="font-size:26px">(ITV, MPEG)</span>','<span class="ref" style="font-size:22px">(ITV, MPEG)</span>');
rep('<div class="abs" style="right:80px;top:560px;text-align:right;font-size:38px;line-height:1.35;color:#16130e">','<div class="abs" style="right:80px;top:470px;text-align:right;font-size:34px;line-height:1.38;color:#16130e">');
{const i=h.indexOf('<!-- 2 FILOGENIA'),j=h.lastIndexOf('</section>',i);
 h=h.slice(0,j)+`  <svg id="capaNinho" class="abs" style="left:1290px;top:668px;width:560px;height:290px" viewBox="0 0 560 290" role="button" tabindex="0" aria-label="Ninho da caba-tatu: clique para as vespas baterem as asas e seguir"><title>Clique no ninho</title><g id="capaNest" transform="translate(190 4) scale(.74)"></g><g id="capaWasps"></g><text x="545" y="282" text-anchor="end" style="font:500 15px var(--f-mono);letter-spacing:.08em;text-transform:uppercase;fill:var(--terra-txt)">clique no ninho</text></svg>\n`+h.slice(j)}
rep('cam:()=>[COVER,.4]','cam:()=>[COVER,.92]');
// slide 2: fonte serifada
rep('font-size:38px;line-height:1.25">investiga','font-size:38px;line-height:1.25" data-x>investiga');
h=h.replace(/<p class="abs" style="([^"]*)font-size:38px;line-height:1\.25"( data-x)?>/g,'<p class="abs lede" style="$1">');
// slide 5: camadas culturais
rep('<p><b>Pluriverso</b> <span class="ref">Escobar, 2018</span><br>Nenhuma classificação é a oficial. As comunidades co-desenham regras e nomes.</p>','<p><b>Pluriverso</b> <span class="ref">Escobar, 2018</span><br>Nenhuma classificação é a oficial. As comunidades co-desenham regras e nomes.</p>\n    <p><b>Muitas camadas culturais</b><br>Para comunidades indígenas, quando uma espécie endêmica desaparece, ela some do ecossistema e também da cultura e da língua. O jogo trabalha essas camadas.</p>');
rep('<div class="abs" style="left:74px;top:250px;width:760px;font-size:27px;line-height:1.3">','<div class="abs" style="left:74px;top:250px;width:780px;font-size:25px;line-height:1.28">');
// slide novo: mídias imersivas
rep('<!-- 6 GAUSSIAN SPLATTING -->',`<!-- 5b MÍDIAS IMERSIVAS -->
<section class="sl" data-i="5b">
  <h2 class="abs" style="left:70px;top:132px">Mídias imersivas: o que vamos usar</h2>
  <ul class="abs midias" style="left:74px;top:230px;width:820px;font-size:27px;line-height:1.28">
    <li><b>Jogos interativos</b>: na web e em cartas.</li>
    <li><b>Captura e modelagem 3D</b>: Gaussian splatting e Blender.</li>
    <li><b>Realidade aumentada e realidade virtual</b>: o ninho físico ganha camadas digitais.</li>
    <li><b>Projection mapping</b>: a árvore projetada no espaço (proposta de instalação).</li>
    <li><b>Desenvolvimento</b>: WebXR no navegador e Unity para os jogos e as experiências.</li>
  </ul>
  <p class="abs" style="left:74px;top:700px;width:820px;font-size:25px;line-height:1.3;border-top:2px solid var(--tinta);padding-top:14px"><b>Inspiração:</b> <a href="https://www.media.mit.edu/projects/imaginary-atlas/overview/" target="_blank" rel="noopener">Atlas Imaginário, Amazônia</a>, de Gabriela Bilá (MIT Media Lab). O trailer está na página do projeto.</p>
  <p class="abs ref" style="left:960px;top:226px;width:900px;font-size:18px">Experiência do visitante, passo a passo <span class="tag" style="vertical-align:0;transform:rotate(-2deg)">proposta</span></p>
  <div class="abs ux" style="left:960px;top:280px;width:900px">
    <div data-from="1" data-go="1"><span>Passo 1</span><strong>Chega à árvore</strong>Encontra o ninho físico da caba-tatu, ampliado.</div>
    <div data-from="2" data-go="2"><span>Passo 2</span><strong>Aponta o celular</strong>Abre no navegador, sem instalar app (WebXR).</div>
    <div data-from="3" data-go="3"><span>Passo 3</span><strong>Toca no ninho</strong>A camada de realidade aumentada abre e pergunta: quem veio primeiro?</div>
    <div data-from="4" data-go="4"><span>Passo 4</span><strong>Entra no ninho</strong>O interior aparece em Gaussian splatting e a árvore se desenrola em volta.</div>
  </div>
</section>

<!-- 6 GAUSSIAN SPLATTING -->`);
rep(" {steps:0,t:'1:00',cam:()=>[VESP,0],n:'Como capturamos"," {steps:4,t:'0:45',cam:()=>[VESP,0],n:'Mídias imersivas que vamos usar: jogos interativos, captura e modelagem 3D (Gaussian splatting, Blender), realidade aumentada e virtual, projection mapping. Desenvolvimento em WebXR e Unity. Inspiração: Atlas Imaginário, Amazônia (Gabriela Bilá, MIT Media Lab), o link abre a página com o trailer. Cada avanço mostra um passo da experiência do visitante. É proposta, não instalação pronta.'},\n {steps:0,t:'0:45',cam:()=>[VESP,0],n:'Como capturamos");
// índices deslocados pelo slide novo
rep("$('stage').classList.toggle('fim',i===10&&st===2)","$('stage').classList.toggle('fim',i===11&&st===2)");
rep("if(i===7&&!$('game').src)","if(i===8&&!$('game').src)");
rep("if(i===6&&!$('splatScene').src)","if(i===7&&!$('splatScene').src)");
rep("$('zoomNest').classList.toggle('in',i===6&&st>=1)","$('zoomNest').classList.toggle('in',i===7&&st>=1)");
rep("if(i===5&&changed)splat()","if(i===6&&changed)splat()");
// rede: hiperlinks
rep('Começar por quem já está perto: Museu Goeldi (LabCom, educação, comunicação), ASU, UC Davis, Guardiões do Marajó. Conversas possíveis: Atlas Imaginário, Amazônia (Gabriela Bilá, MIT Media Lab), Meriti Lab e Matematicando.','Começar por quem já está perto: <a href="https://www.gov.br/museugoeldi/pt-br" target="_blank" rel="noopener">Museu Goeldi</a> (LabCom, educação, comunicação), <a href="https://www.asu.edu/" target="_blank" rel="noopener">Arizona State University</a>, <a href="https://www.ucdavis.edu/" target="_blank" rel="noopener">UC Davis</a>, Guardiões do Marajó. Conversas possíveis: <a href="https://www.media.mit.edu/projects/imaginary-atlas/overview/" target="_blank" rel="noopener">Atlas Imaginário, Amazônia</a> (Gabriela Bilá, MIT Media Lab), Meriti Lab e Matematicando.');
rep('<p style="font-size:20px;margin:0">Site do projeto:<br><b style="font-size:17px;word-break:break-all">rogeriobie2016-ship-it.github.io/filogenia-viva</b></p>','<p style="font-size:20px;margin:0">Site do projeto:<br><a href="https://rogeriobie2016-ship-it.github.io/filogenia-viva/" target="_blank" rel="noopener" style="font-size:17px;word-break:break-all">rogeriobie2016-ship-it.github.io/filogenia-viva</a></p>');
rep('<p style="font-size:30px;margin:0 0 10px"><b>Site do projeto</b><br>rogeriobie2016-ship-it.github.io/filogenia-viva</p>','<p style="font-size:30px;margin:0 0 10px"><b>Site do projeto</b><br><a href="https://rogeriobie2016-ship-it.github.io/filogenia-viva/" target="_blank" rel="noopener">rogeriobie2016-ship-it.github.io/filogenia-viva</a></p>');
// JS: vespas da capa (mesmo desenho do site, src/lib/bichos.js)
rep('/* ---------- roteiro ---------- */',`/* ---------- capa: ninho e vespas clicáveis ---------- */
const WSP={head:'M0,-72 C9,-72 15,-68 15,-62 C15,-56 9,-53 0,-53 C-9,-53 -15,-56 -15,-62 C-15,-68 -9,-72 0,-72Z',
 parts:['M0,-52 C10,-52 16,-45 16,-34 C16,-22 10,-14 0,-13 C-10,-14 -16,-22 -16,-34 C-16,-45 -10,-52 0,-52Z','M0,-13 C2.2,-13 2.6,-8 3,-3 C3.6,2 6,5 6.5,8 L-6.5,8 C-6,5 -3.6,2 -3,-3 C-2.6,-8 -2.2,-13 0,-13Z','M0,8 C10,8 17,18 17,32 C17,50 8,68 0,80 C-8,68 -17,50 -17,32 C-17,18 -10,8 0,8Z'],
 det:'M-9,-41 Q0,-37 9,-41 M-8,-24 Q0,-20 8,-24 M-15.5,22 Q0,28 15.5,22 M-16.6,36 Q0,42 16.6,36 M-13.6,50 Q0,56 13.6,50 M-8.6,62 Q0,67 8.6,62 M0,80 L0,89',
 ant:'M4,-70 C7,-78 11,-83 16,-85 C24,-88 31,-96 33,-106',legs:['M12,-46 L24,-57 L33,-73 L37,-83','M14,-32 L32,-24 L46,-6 L52,6','M12,-20 L30,-4 L40,26 L46,44'],
 wf:'M13,-42 C30,-52 62,-62 92,-58 C104,-56 108,-48 100,-42 C82,-30 44,-28 13,-38Z',wh:'M12,-34 C28,-32 52,-30 70,-22 C76,-18 72,-12 64,-12 C44,-12 24,-22 12,-30Z'};
function wasp(p,x,y,r,s){const o=el('g',{class:'wasp',transform:\`translate(\${x} \${y}) rotate(\${r}) scale(\${s})\`},p),g=el('g',{class:'bd'},o);
 for(const sx of [1,-1]){const hf=el('g',{transform:\`scale(\${sx} 1)\`},g),w=el('g',{class:'wg'},hf);
  for(const d of [WSP.wf,WSP.wh])el('path',{d,fill:'#f3ebd9','fill-opacity':.8,stroke:'#16130e','stroke-width':1.6},w);
  WSP.legs.forEach(d=>el('path',{d,fill:'none',stroke:'#16130e','stroke-width':2.6,'stroke-linecap':'round','stroke-linejoin':'round'},hf));
  el('path',{d:WSP.ant,fill:'none',stroke:'#16130e','stroke-width':2.3,'stroke-linecap':'round'},hf)}
 el('path',{d:WSP.head,fill:'#16130e'},g);WSP.parts.forEach(d=>el('path',{d,fill:'#16130e'},g));el('path',{d:WSP.det,fill:'none',stroke:'#e2a22b','stroke-width':1.7},g);return o}
nestArt($('capaNest'));
[[95,150,-55,.62],[430,95,40,.7],[395,225,115,.55],[250,60,-8,.42]].forEach(a=>wasp($('capaWasps'),...a));
function voa(){const ws=[...document.querySelectorAll('#capaWasps .wasp')];ws.forEach(w=>w.classList.add('fly'));buzz();
 setTimeout(()=>{if(cur===0)next();setTimeout(()=>ws.forEach(w=>w.classList.remove('fly')),900)},RM?0:950)}
$('capaNinho').addEventListener('click',voa);
document.querySelectorAll('[data-go]').forEach(d=>d.addEventListener('click',()=>go(cur,+d.dataset.go)));

/* ---------- roteiro ---------- */`);
rep("{nome:'Antônio Rogério Bié de Moura',ig:'',in:'',email:''}","{nome:'Antônio Rogério Bié de Moura',ig:'',in:'',email:'abiedemo@asu.edu'}");rep("{nome:'Melquisedeque Valente',ig:'',in:'',email:''}","{nome:'Melquisedeque Valente',ig:'',in:'',email:'melquivalente99@gmail.com'}");rep("{nome:'Lívia Pires do Prado',ig:'',in:'',email:''}","{nome:'Lívia Pires do Prado',ig:'',in:'',email:'livia.pires7@gmail.com'}");rep("{nome:'Nonny de la Peña',ig:'',in:'',email:''}","{nome:'Nonny de la Peña',ig:'',in:'',email:'anonny@asu.edu'}");
fs.writeFileSync(f,h);
try{new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1]);console.log('js ok',h.length)}catch(e){console.log('ERRO JS',e.message)}
console.log(/[—–]/.test(h)?'TRAVESSAO!':'sem travessao', (h.match(/<section class="sl"/g)||[]).length,'slides', (h.match(/\{steps:/g)||[]).length,'paradas');

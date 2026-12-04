import fs from 'node:fs';
const [src,out,tree,agr]=process.argv.slice(2);
let h=fs.readFileSync(src,'utf8');
// parada 3: foto própria do ninho
h=h.replace('<img src="assets/ninho-caba-tatu_fonte-blogspot.jpg" alt="Ninho da caba-tatu em um tronco"><span class="cred">Foto: Marcos Grangeiro (Guaranature), via blogspot</span>','<img src="assets/ninho-fechado.jpg" alt="Ninho da caba-tatu em um tronco, com vespas no topo" style="object-position:40% 55%"><span class="cred">Foto: acervo do projeto Filogenia Viva</span>');
h=h.replace('#ghost.over{opacity:.62;transform:translate(-470px,-150px) rotate(84deg) scale(2.15)}','#ghost.over{opacity:.6;transform:translate(-504px,-131px) rotate(80deg) scale(1.2)}');
// parada 7: foto própria + cena superspl.at
const a=h.indexOf('<!-- 7 NINHO -->'),b=h.indexOf('<!-- 8 JOGOS -->');
h=h.slice(0,a)+`<!-- 7 NINHO -->
<section class="sl" data-i="6">
  <h2 class="abs" style="left:70px;top:132px">Demo imersiva: entrar no ninho <span class="tag">em construção</span></h2>
  <div id="zoomNest"><img src="assets/ninho-aberto.jpg" alt="Ninho da caba-tatu aberto, com vespas"><span class="cred">Foto: acervo do projeto Filogenia Viva</span></div>
  <div class="abs" style="left:500px;top:215px;width:370px;font-size:25px;line-height:1.3">
    <p>A câmera entra pela abertura do ninho e percorre o interior.</p>
    <p>Ao lado: <b>cena em Gaussian splatting</b>, navegável. Arraste para girar.</p>
    <p>Próximo passo: captura macro da caba-tatu e do ninho com o Melqui.</p>
    <p class="ref">Arquitetura de ninhos: Wenzel, 2020.</p>
    <p class="ref" style="font-size:17px">Se a cena não abrir: superspl.at/scene/a54d382b</p>
  </div>
  <iframe id="splatScene" class="abs" title="Cena em Gaussian splatting (SuperSplat)" allow="fullscreen; xr-spatial-tracking" style="left:900px;top:205px;width:960px;height:740px;border:3px solid var(--gray);border-radius:12px;background:#111"></iframe>
</section>

`+h.slice(b);
h=h.replace('#zoomNest{position:absolute;left:70px;top:205px;width:560px;height:740px','#zoomNest{position:absolute;left:70px;top:205px;width:400px;height:740px');
h=h.replace('transform-origin:61% 9.5%','transform-origin:43% 42%').replace('#zoomNest.in img{transform:scale(9);filter:brightness(.45)}','#zoomNest.in img{transform:scale(5)}');
// remove esquema antigo do interior
const c=h.indexOf("{const s=$('nestIn');"),d=h.indexOf("{const s=$('rings');");
h=h.slice(0,c)+h.slice(d);
h=h.replace("if(i===7&&!$('game').src)$('game').src=GAME_URL;","if(i===7&&!$('game').src)$('game').src=GAME_URL;\n  if(i===6&&!$('splatScene').src)$('splatScene').src=SPLAT_URL;");
h=h.replace("const SITE_URL=","const SPLAT_URL='https://superspl.at/s?id=a54d382b';\n// Contatos do encerramento: preencha ig, in (LinkedIn) e email. Campo vazio não aparece.\nconst CONTATOS=[\n {nome:'Antônio Rogério Bié de Moura',ig:'',in:'',email:''},\n {nome:'Melquisedeque Valente',ig:'',in:'',email:''},\n {nome:'Lívia Pires do Prado',ig:'',in:'',email:''},\n {nome:'Nonny de la Peña',ig:'',in:'',email:''}\n];\nconst SITE_URL=");
// encerramento com QR e contatos
const e=h.indexOf('<div data-only="1" class="fimtx">'),f=h.indexOf('</section>',e);
h=h.slice(0,e)+`<div data-only="1" class="fimtx">
    <h2>Obrigado!</h2>
    <p>O que vocês mudariam antes de consolidarmos a proposta?</p>
    <div style="display:flex;gap:50px;justify-content:center;align-items:center;margin-top:34px;text-align:left">
      <div id="qrbox" style="padding:12px"><div id="qr2" style="width:230px;height:230px"></div></div>
      <div><p style="font-size:30px;margin:0 0 10px"><b>Site do projeto</b><br>rogeriobie2016-ship-it.github.io/filogenia-viva</p><div id="contatos" style="font-size:23px;line-height:1.45"></div></div>
    </div>
  </div>
`+h.slice(f);
h=h.replace('.fimtx{position:absolute;left:0;right:0;top:330px;text-align:center}/*x*/.zz{top:0','.fimtx{position:absolute;left:0;right:0;top:250px').replace("#qr img,#qr canvas{width:170px!important;height:170px!important}","#qr img,#qr canvas{width:170px!important;height:170px!important}\n#qr2 img,#qr2 canvas{width:230px!important;height:230px!important}\n.fimtx #contatos b{color:#fff}");
h=h.replace("s.onload=()=>{try{new QRCode($('qr'),{text:SITE_URL,width:170,height:170})}catch(_){}}","s.onload=()=>{try{new QRCode($('qr'),{text:SITE_URL,width:170,height:170});new QRCode($('qr2'),{text:SITE_URL,width:230,height:230})}catch(_){}}");
h=h.replace("drawModes();go(fromHash(),0,true);","$('contatos').innerHTML=CONTATOS.map(c=>{const p=[c.ig&&'Instagram '+c.ig,c.in&&'LinkedIn '+c.in,c.email].filter(Boolean);return p.length?`<div><b>${c.nome}</b> · ${p.join(' · ')}</div>`:''}).join('');\ndocument.querySelectorAll('iframe').forEach(f=>f.addEventListener('mouseleave',()=>{f.blur();window.focus()}));\ndrawModes();go(fromHash(),0,true);");
h=h.replace("n:'Demo em construção. Avance: a câmera entra pela abertura do ninho e aparece o esquema conceitual. Diga que o modelo real depende da captura com o Melqui. Arquitetura: Wenzel, 2020.'","n:'Demo em construção. Avance: a foto dá zoom na abertura do ninho. Ao lado, a cena em Gaussian splatting (SuperSplat): arraste para girar. Depois de mexer na cena, tire o mouse de cima dela para as setas voltarem a passar os slides. Diga que a captura macro com o Melqui é o próximo passo. Arquitetura: Wenzel, 2020.'");
h=h.replace("Avance para a tela de encerramento.'","Avance: tela com o QR do site e os contatos. Avance de novo: tela de encerramento do JECCTI.'");
h=h.replace('__TREE__',fs.readFileSync(tree,'utf8').trim()).replace('__AGR__',fs.readFileSync(agr,'utf8').trim()).replace('__GAME__','../index.html#jogo');
fs.writeFileSync(out,h);
console.log('ok',h.length, /blogspot|nestIn|__/.test(h)?'RESTO: '+h.match(/blogspot|nestIn|__\w+/g):'limpo', /[—–]/.test(h.replace(/<script[\s\S]*?<\/script>/g,m=>m))?'TRAVESSAO':'sem travessao');

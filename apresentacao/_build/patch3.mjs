// Rodada 4: contatos com fotos, QRs, Guardiões com fotos, trailer do Atlas, cards de mídias, pilares, fonte do portfólio, folhas.
// Uso: node _build/patch3.mjs index.html   (depois de build.mjs e patch2.mjs)
import fs from 'node:fs';
const f = process.argv[2];
let h = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (!h.includes(a)) { console.log('NAO ACHEI:', a.slice(0, 70)); return; } h = h.replace(a, () => b); };
const between = (ini, fim, novo) => {
  const i = h.indexOf(ini), j = h.indexOf(fim, i);
  if (i < 0 || j < 0) { console.log('NAO ACHEI BLOCO:', ini.slice(0, 60)); return; }
  h = h.slice(0, i) + novo + h.slice(j);
};

// ---------- folhas (mata) ----------
const leaf = "M0 0C70-80 220-95 340-20C230 40 90 40 0 0Z";
const grupo = [[-78, 1], [-58, .92], [-38, .8], [-18, .66]].map(([r, s]) => `<path transform='rotate(${r}) scale(${s})' d='${leaf}'/>`).join('');
const svgLeaves = `<svg xmlns='http://www.w3.org/2000/svg' width='1920' height='330' viewBox='0 0 1920 330'><g fill='#23513a'><g transform='translate(-30 345)'>${grupo}</g><g transform='translate(1950 345) scale(-1 1)'>${grupo}</g></g><g fill='#a63a22'><path transform='translate(150 350) rotate(-48) scale(.5)' d='${leaf}'/><path transform='translate(1770 350) scale(-1 1) rotate(-48) scale(.5)' d='${leaf}'/></g></svg>`;
const leavesUri = 'data:image/svg+xml,' + svgLeaves.replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E');

// ---------- CSS ----------
const css = `
/* ===== rodada 4: fonte do portfólio (Newsreader), mata, cards, pilares, equipe ===== */
@font-face{font-family:'Newsreader';src:url(fonts/newsreader.woff2) format('woff2');font-weight:200 800;font-style:normal;font-display:swap}
@font-face{font-family:'Newsreader';src:url(fonts/newsreader-italic.woff2) format('woff2');font-weight:200 800;font-style:italic;font-display:swap}
:root{--f-display:'Newsreader','Instrument Serif',Georgia,serif;--f-corpo:'Newsreader',Georgia,serif}
body{font-family:var(--f-corpo);font-weight:400}
h1{font-weight:500;font-size:140px;letter-spacing:-.025em}
h2{font-weight:500;font-size:66px}
h3{font-weight:500}
i,em{font-size:1em}
.sl[data-i="0"] h2{font-size:50px!important;font-weight:400}
.lede{font:400 42px/1.16 var(--f-corpo)!important}
.big strong{font:500 88px/.9 var(--f-display)}
#stage::after{display:block;content:"";left:0;top:auto;bottom:0;width:1920px;height:330px;border:0;z-index:-1;opacity:.2;background:url("${leavesUri}") 0 0/1920px 330px no-repeat}
#stage.fim::after{display:none}
.mcards{display:grid;grid-template-columns:repeat(5,1fr);gap:22px}
.mcard{background:var(--claro);border:2px solid var(--tinta);box-shadow:6px 6px 0 var(--mata);padding:16px 18px 16px;font-size:21px;line-height:1.24}
.mcard:nth-child(2){box-shadow:6px 6px 0 var(--terra)}.mcard:nth-child(3){box-shadow:6px 6px 0 var(--mel)}.mcard:nth-child(4){box-shadow:6px 6px 0 var(--galho2)}.mcard:nth-child(5){box-shadow:6px 6px 0 var(--tinta)}
.mcard svg{width:104px;height:80px;display:block;margin:0 0 10px;fill:none;stroke:var(--tinta);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.mcard svg .f{fill:var(--mel)}.mcard svg .g{fill:var(--mata);stroke:none}
.mcard strong{display:block;font:500 31px/1.04 var(--f-display);margin:0 0 6px}
.mcard span{font:500 14px var(--f-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--terra-txt);display:block;margin-bottom:6px}
.midia .ux{gap:18px 22px}
.midia .ux div{font-size:20px;line-height:1.24;padding:11px 16px 13px}
.midia .ux div strong{font-size:33px;font-weight:500;margin-bottom:5px}
.midia .ux div span{font-size:14px}
.pilares{display:grid;grid-template-columns:1fr 1fr;gap:22px 24px}
.pilares div{background:var(--claro);border:2px solid var(--tinta);border-top:14px solid var(--terra);box-shadow:6px 6px 0 var(--tinta);padding:12px 18px 16px;font-size:21px;line-height:1.26}
.pilares div:nth-child(2){border-top-color:var(--mel)}.pilares div:nth-child(3){border-top-color:var(--mata)}.pilares div:nth-child(4){border-top-color:var(--galho2)}
.pilares strong{display:block;font:500 33px/1.04 var(--f-display);margin:2px 0 7px}
.pilares span{font:500 14px var(--f-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--terra-txt);display:block}
.time{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}
.time .p{font-size:19px;line-height:1.32}
.time .f{height:300px;border:2px solid var(--tinta);box-shadow:6px 6px 0 var(--terra);background:var(--fibra);overflow:hidden;margin-bottom:14px;display:flex;align-items:center;justify-content:center;font:500 110px var(--f-display);color:var(--galho2)}
.time .p:nth-child(2) .f{box-shadow:6px 6px 0 var(--mata)}.time .p:nth-child(3) .f{box-shadow:6px 6px 0 var(--mel)}.time .p:nth-child(4) .f{box-shadow:6px 6px 0 var(--galho2)}
.time .f img{width:100%;height:100%;object-fit:cover;display:block}
.time strong{display:block;font:500 29px/1.05 var(--f-display);margin-bottom:6px}
.time a,.time span{display:block;font:400 16px/1.5 var(--f-mono);letter-spacing:.01em;word-break:break-all}
.qrb{display:flex;gap:20px;align-items:center}
.qrb .q{background:var(--claro);border:2px solid var(--tinta);box-shadow:6px 6px 0 var(--terra);padding:10px;flex:none}
.qrb p{font-size:23px;line-height:1.25;margin:0}
#qr2,#qr3,#qrIg{width:180px;height:180px}
#qr2 img,#qr2 canvas,#qr3 img,#qr3 canvas,#qrIg img,#qrIg canvas{width:180px!important;height:180px!important}
`;
{ const i = h.lastIndexOf('</style>'); h = h.slice(0, i) + css + h.slice(i); }

// ---------- metodologia em pilares ----------
between('<div class="abs" style="left:74px;top:250px;width:780px;font-size:25px;line-height:1.28">', '<div id="modes"></div>', `<div class="abs pilares" style="left:70px;top:252px;width:800px">
    <div><span>Pilar 1 · Krenak, 2019</span><strong>Adiar o fim do mundo</strong>Cada jogo conta mais uma história. Quando uma espécie some, somem nomes e histórias.</div>
    <div><span>Pilar 2 · Krenak, 2022</span><strong>Futuro ancestral</strong>O tempo profundo da árvore encontra a memória de quem convive com esses insetos.</div>
    <div><span>Pilar 3 · Escobar, 2018</span><strong>Pluriverso</strong>Nenhuma classificação é a oficial. As comunidades co-desenham regras e nomes.</div>
    <div><span>Pilar 4</span><strong>Muitas camadas culturais</strong>Quando uma espécie endêmica desaparece, ela some do ecossistema e também da cultura e da língua.</div>
  </div>
  <p class="abs" style="left:74px;top:745px;width:790px;font-size:22px;line-height:1.3;border-top:2px solid var(--tinta);padding-top:12px"><b>CLPI e princípios CARE:</b> <span id="care"></span></p>
  `);

// ---------- mídias imersivas em cards ----------
between('<!-- 5b MÍDIAS IMERSIVAS -->', '<!-- 6 GAUSSIAN SPLATTING -->', `<!-- 5b MÍDIAS IMERSIVAS -->
<section class="sl midia" data-i="5b">
  <h2 class="abs" style="left:70px;top:126px">Mídias imersivas: o que vamos usar</h2>
  <div class="abs mcards" style="left:70px;top:218px;width:1780px">
    <div class="mcard"><svg viewBox="0 0 104 80"><path d="M28 24h48a18 18 0 0 1 18 18v8a13 13 0 0 1-24 7l-4-7H38l-4 7a13 13 0 0 1-24-7v-8a18 18 0 0 1 18-18z"/><path d="M32 34v14M25 41h14"/><circle class="f" cx="68" cy="36" r="4"/><circle class="f" cx="78" cy="46" r="4"/></svg><span>01</span><strong>Jogos interativos</strong>Na web e em cartas.</div>
    <div class="mcard"><svg viewBox="0 0 104 80"><path d="M52 8l30 16v30L52 72 22 54V24z"/><path d="M22 24l30 16 30-16M52 40v32"/><circle class="g" cx="8" cy="20" r="3"/><circle class="g" cx="12" cy="58" r="2.5"/><circle class="g" cx="94" cy="14" r="2.5"/><circle class="g" cx="96" cy="50" r="3.5"/><circle class="g" cx="90" cy="70" r="2"/><circle class="g" cx="6" cy="40" r="2"/></svg><span>02</span><strong>Captura e modelagem 3D</strong>Gaussian splatting e Blender.</div>
    <div class="mcard"><svg viewBox="0 0 104 80"><rect x="6" y="10" width="28" height="58" rx="5"/><path d="M16 60h8"/><path class="f" d="M12 18h16v20H12z"/><path d="M48 30h44a5 5 0 0 1 5 5v20a5 5 0 0 1-5 5H82l-5-8H63l-5 8H48a5 5 0 0 1-5-5V35a5 5 0 0 1 5-5z"/><path d="M50 30c3-11 37-11 40 0"/></svg><span>03</span><strong>Realidade aumentada e virtual</strong>No celular e no Meta Quest: o ninho físico ganha camadas digitais.</div>
    <div class="mcard"><svg viewBox="0 0 104 80"><path class="f" d="M40 40L98 10v60L40 52z"/><rect x="4" y="32" width="36" height="26" rx="4"/><circle cx="27" cy="45" r="7"/><path d="M11 58v8M33 58v8"/></svg><span>04</span><strong>Projection mapping</strong>A árvore projetada no espaço (proposta de instalação).</div>
    <div class="mcard"><svg viewBox="0 0 104 80"><path d="M34 22L12 40l22 18M70 22l22 18-22 18"/><path d="M60 12L44 68" stroke="#a63a22"/></svg><span>05</span><strong>Desenvolvimento</strong>WebXR no navegador e Unity para os jogos e as experiências.</div>
  </div>
  <p class="abs ref" style="left:70px;top:538px;width:840px;font-size:17px">Referência de projection mapping · trailer</p>
  <iframe id="atlas" class="abs" title="Trailer do Atlas Imaginário, Amazônia" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen src="https://www.youtube-nocookie.com/embed/sDGVry0uioA?rel=0" style="left:70px;top:572px;width:540px;height:304px;background:#111"></iframe>
  <div class="abs" style="left:640px;top:572px;width:280px;font-size:21px;line-height:1.28">
    <p><b><a href="https://www.media.mit.edu/projects/imaginary-atlas/overview/" target="_blank" rel="noopener">Atlas Imaginário, Amazônia</a></b></p>
    <p>Instalação imersiva de Gabriela Bilá, do MIT Media Lab, em turnê pelo mundo.</p>
    <p>Nossa referência para a árvore projetada no espaço.</p>
  </div>
  <p class="abs ref" style="left:960px;top:538px;width:890px;font-size:17px">Experiência do visitante, passo a passo <span class="tag" style="vertical-align:0;transform:rotate(-2deg);font-size:15px;padding:2px 9px">proposta</span></p>
  <div class="abs ux" style="left:960px;top:584px;width:890px">
    <div data-from="1" data-go="1"><span>Passo 1</span><strong>Chega à árvore</strong>Encontra o ninho físico da caba-tatu, ampliado.</div>
    <div data-from="2" data-go="2"><span>Passo 2</span><strong>Aponta o celular</strong>Abre no navegador, sem instalar app (WebXR).</div>
    <div data-from="3" data-go="3"><span>Passo 3</span><strong>Toca no ninho</strong>A camada de realidade aumentada abre e pergunta: quem veio primeiro?</div>
    <div data-from="4" data-go="4"><span>Passo 4</span><strong>Entra no ninho</strong>O interior aparece em Gaussian splatting e a árvore se desenrola em volta.</div>
  </div>
</section>

`);

rep('Como capturamos: Gaussian splatting', 'Como vamos capturar: Gaussian splatting');

// ---------- Guardiões do Marajó com fotos e QR do Instagram ----------
between('<!-- 10 GUARDIÕES DO MARAJÓ -->', '<!-- 11 PRÓXIMOS PASSOS -->', `<!-- 10 GUARDIÕES DO MARAJÓ -->
<section class="sl" data-i="9">
  <h2 class="abs" style="left:70px;top:126px">Guardiões do Marajó</h2>
  <div class="abs" style="left:74px;top:228px;width:480px;font-size:27px;line-height:1.3">
    <p>Projeto de educação em <b>escolas ribeirinhas do Marajó</b>, ligado ao coautor Melquisedeque Valente.</p>
    <p>A narrativa infantil <b>“A caba-tatu e o ninho na mangueira”</b> se passa no Marajó.</p>
    <p>É por onde pensamos os jogos que funcionam sem internet e em cartas.</p>
  </div>
  <div class="abs qrb" style="left:74px;top:700px;width:500px">
    <div class="q"><div id="qrIg"></div></div>
    <p><b>Instagram</b><br><a href="https://www.instagram.com/guardioes_do_marajo/" target="_blank" rel="noopener">@guardioes_do_marajo</a></p>
  </div>
  <div class="ph" style="left:600px;top:228px;width:400px;height:500px"><img src="assets/guardioes-1.webp" alt="Exposição de biodiversidade na Escola CEPE, Terra Firme, Belém"></div>
  <div class="ph" style="left:1025px;top:228px;width:400px;height:500px;box-shadow:7px 7px 0 var(--mata)"><img src="assets/guardioes-2.webp" alt="Revista de Games dos Guardiões do Marajó"></div>
  <div class="ph" style="left:1450px;top:228px;width:400px;height:500px;box-shadow:7px 7px 0 var(--mel)"><img src="assets/guardioes-3.webp" alt="Aniversário de 2 anos dos Guardiões do Marajó"></div>
  <p class="abs ref" style="left:600px;top:748px;width:1250px;font-size:16px">Imagens: publicações do Instagram @guardioes_do_marajo.</p>
  <svg style="display:none" aria-hidden="true"><g id="nestArt"></g></svg>
</section>

`);

// ---------- tela final: equipe, contatos e QRs ----------
between('<div data-only="1" class="fimtx">', '</section>', `<div data-only="1" class="abs" style="inset:0">
    <h2 class="abs" style="left:70px;top:124px;font-size:96px">Obrigado!</h2>
    <p class="abs" style="left:590px;top:150px;width:740px;font-size:30px;line-height:1.2">O que vocês mudariam antes de consolidarmos a proposta?</p>
    <div class="abs time" style="left:70px;top:262px;width:1250px">
      <div class="p"><div class="f"><img src="assets/equipe-rogerio.jpg" alt="Antônio Rogério Bié de Moura" style="object-position:50% 45%"></div><strong>Antônio Rogério Bié de Moura</strong><a href="mailto:abiedemo@asu.edu">abiedemo@asu.edu</a><a href="https://www.linkedin.com/in/rogerio-bie" target="_blank" rel="noopener">linkedin.com/in/rogerio-bie</a><a href="https://wa.me/18186945652" target="_blank" rel="noopener">WhatsApp +1 818 694 5652</a></div>
      <div class="p"><div class="f"><img src="assets/equipe-melqui.jpg" alt="Melquisedeque Valente" style="object-position:50% 58%"></div><strong>Melquisedeque Valente</strong><a href="mailto:melquivalente99@gmail.com">melquivalente99@gmail.com</a><a href="https://www.linkedin.com/in/melquisedeque-valente-a52a17149" target="_blank" rel="noopener">LinkedIn: melquisedeque-valente</a><a href="https://wa.me/559192849235" target="_blank" rel="noopener">WhatsApp +55 91 9284-9235</a></div>
      <div class="p"><div class="f"><img src="assets/equipe-livia.jpg" alt="Lívia Pires do Prado" style="object-position:50% 55%"></div><strong>Lívia Pires do Prado</strong><a href="mailto:livia.pires7@gmail.com">livia.pires7@gmail.com</a><a href="https://www.linkedin.com/in/l%C3%ADvia-pires-do-prado-8b36ab212" target="_blank" rel="noopener">LinkedIn: lívia-pires-do-prado</a></div>
      <div class="p"><div class="f"><img src="assets/equipe-nonny.jpg" alt="Nonny de la Peña" style="object-position:50% 30%"></div><strong>Nonny de la Peña</strong><a href="mailto:anonny@asu.edu">anonny@asu.edu</a><span style="opacity:.7;font-size:13px">Foto: TED</span></div>
    </div>
    <div class="abs qrb" style="left:1375px;top:262px;width:480px">
      <div class="q"><div id="qr2"></div></div>
      <p><b>Site do projeto</b><br><a href="https://rogeriobie2016-ship-it.github.io/filogenia-viva/" target="_blank" rel="noopener" style="font-size:17px;word-break:break-all">rogeriobie2016-ship-it.github.io/filogenia-viva</a></p>
    </div>
    <div class="abs qrb" style="left:1375px;top:500px;width:480px">
      <div class="q" style="box-shadow:6px 6px 0 var(--mata)"><div id="qr3"></div></div>
      <p><b>Vamos conversar</b><br>Portfólio do Rogério<br><a href="http://rogeriobie.site/" target="_blank" rel="noopener">rogeriobie.site</a></p>
    </div>
    <div id="contatos" hidden></div>
  </div>
`);

rep("new QRCode($('qr2'),{text:SITE_URL,width:230,height:230})", "new QRCode($('qr2'),{text:SITE_URL,width:230,height:230});new QRCode($('qr3'),{text:'http://rogeriobie.site/',width:230,height:230});new QRCode($('qrIg'),{text:'https://www.instagram.com/guardioes_do_marajo/',width:230,height:230})");

// árvore não passa por baixo do texto dos próximos passos; pergunta na serifa
rep("cam:s=>[COVER,s?0:.25]", "cam:s=>[COVER,0]");
rep("font:italic 700 46px/1.15 'Archivo Variable',Archivo,Arial,sans-serif;color:var(--formiga)", "font:italic 500 50px/1.12 var(--f-display);color:var(--terra)");

if (/[—–]/.test(h.replace(/<script[\s\S]*?<\/script>/g, m => m))) console.log('AVISO: travessao encontrado');
fs.writeFileSync(f, h);
// checagem de sintaxe do JS
const m = h.match(/<script>([\s\S]*?)<\/script>/);
try { new Function(m[1]); console.log('ok js', h.length); } catch (e) { console.log('ERRO JS', e.message); }

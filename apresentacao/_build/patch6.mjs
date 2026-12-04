// Rodada 7: slide do Gaussian splatting em cards com cena embutida, fotos maiores na tela final.
// Uso: node _build/patch6.mjs index.html   (depois de patch5.mjs)
import fs from 'node:fs';
const f = process.argv[2];
let h = fs.readFileSync(f, 'utf8');
const cut = (ini, fim, novo) => { const i = h.indexOf(ini), j = h.indexOf(fim, i); if (i < 0 || j < 0) { console.log('NAO ACHEI:', ini.slice(0, 60)); return; } h = h.slice(0, i) + novo + h.slice(j); };
const rep = (a, b) => { if (!h.includes(a)) { console.log('NAO ACHEI:', a.slice(0, 70)); return; } h = h.replace(a, () => b); };

const folha = (x, y, r, s, c) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0C14-26 52-34 84-18C58 6 22 10 0 0Z" fill="${c}" stroke="#16130e" stroke-width="1.6"/>`;
const ramo = `<svg class="abs" style="left:60px;top:842px;width:900px;height:130px;pointer-events:none" viewBox="0 0 900 130" aria-hidden="true"><path d="M10 96 C200 60 420 120 640 70 C740 48 820 60 890 40" fill="none" stroke="#8a7753" stroke-width="6" stroke-linecap="round"/>${[[70, 86, -70, .9, '#23513a'], [150, 80, 40, .8, '#2f6a4b'], [250, 84, -60, 1, '#23513a'], [340, 92, 50, .8, '#e2a22b'], [440, 96, -65, .95, '#23513a'], [530, 88, 45, .85, '#2f6a4b'], [630, 72, -62, 1, '#23513a'], [720, 56, 48, .8, '#a63a22'], [810, 52, -58, .9, '#23513a']].map(a => folha(...a)).join('')}</svg>`;

cut('<!-- 6 GAUSSIAN SPLATTING -->', '<!-- 7 NINHO -->', `<!-- 6 GAUSSIAN SPLATTING -->
<section class="sl" data-i="5" id="slSplat">
  <h2 class="abs" style="left:70px;top:126px">Como vamos capturar: Gaussian splatting</h2>
  <div class="abs pilares gs" style="left:70px;top:226px;width:920px">
    <div><span>01 · O que é</span><strong>Manchas 3D, não triângulos</strong>A cena vira <b>milhões de pequenas manchas 3D semitransparentes</b> (elipsoides com cor e transparência).</div>
    <div><span>02 · Como nasce</span><strong>Muitas fotos, vários ângulos</strong>As manchas são <b>otimizadas a partir de muitas fotos</b> do objeto.</div>
    <div><span>03 · Onde roda</span><strong>No navegador e no celular</strong>Em <b>tempo real</b>, preservando texturas finas, como o papel do ninho e os pelos da vespa.</div>
    <div><span>04 · Para inseto</span><strong>Captura macro dedicada</strong><b>50 a 200 fotos com empilhamento de foco.</b> Fotos de artigos e da internet não servem.</div>
  </div>
  <div class="abs fluxo" style="left:70px;top:742px;width:920px"><span>Fluxo previsto</span><b>Macrofotografia</b><i></i><b>Blender</b><i></i><b>Gaussian splatting</b><i></i><b>Web e celular</b></div>
  ${ramo}
  <iframe id="splat2" class="abs" title="Cena em Gaussian splatting (SuperSplat)" allow="fullscreen; xr-spatial-tracking" style="left:1050px;top:226px;width:800px;height:640px;background:#111"></iframe>
  <p class="abs ref" style="left:1050px;top:886px;width:800px;font-size:16px;text-align:center">Cena real em Gaussian splatting (SuperSplat). Arraste para girar.</p>
  <canvas id="splat" width="700" height="800" style="display:none"></canvas>
</section>

`);

rep('style="object-position:50% 58%"', 'style="object-position:50% 45%"');
rep('style="object-position:50% 55%"></div><strong>Lívia', 'style="object-position:68% 50%"></div><strong>Lívia');
rep('style="object-position:50% 30%"', 'style="object-position:52% 50%"');
rep('<div class="abs qrb" style="left:1375px;top:500px;width:480px">', '<div class="abs qrb" style="left:1375px;top:560px;width:480px">');

{ const ci = h.lastIndexOf('</style>'); h = h.slice(0, ci) + `.time .f{height:470px}
.time strong{font-size:31px}
.time a,.time span{font-size:17px}
.sl #qr2,.sl #qr3{width:230px;height:230px}
.sl #qr2 img,.sl #qr2 canvas,.sl #qr3 img,.sl #qr3 canvas{width:230px!important;height:230px!important}
.pilares.gs div{font-size:22px;padding:14px 20px 20px}
.pilares.gs strong{font-size:35px}
.pilares.gs b{font-weight:650}
.fluxo{display:flex;align-items:center;gap:14px;font-size:22px}
.fluxo span{font:500 14px var(--f-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--terra-txt);margin-right:6px}
.fluxo b{background:var(--mata);color:var(--claro);font:700 19px var(--f-grot);font-stretch:68%;letter-spacing:.08em;text-transform:uppercase;padding:9px 14px;border:2px solid var(--tinta);box-shadow:4px 4px 0 var(--mel)}
.fluxo i{width:26px;height:2px;background:var(--tinta);position:relative;flex:none}
.fluxo i::after{content:"";position:absolute;right:-1px;top:-5px;border-left:9px solid var(--tinta);border-top:6px solid transparent;border-bottom:6px solid transparent}
` + h.slice(ci); }

{ const js = `<script>
{const s=document.getElementById('slSplat'),fr=document.getElementById('splat2'),U='https://superspl.at/s?id=a54d382b';
 const liga=()=>{if(s.classList.contains('on')){if(fr.getAttribute('src')!==U)fr.src=U}else if(fr.getAttribute('src'))fr.removeAttribute('src')};
 new MutationObserver(liga).observe(s,{attributes:true,attributeFilter:['class']});liga()}
</script>
`; const i = h.lastIndexOf('</body>'); h = h.slice(0, i) + js + h.slice(i); }

if (/[—–]/.test(h)) console.log('AVISO: travessao');
fs.writeFileSync(f, h);
let ok = true; for (const m of h.matchAll(/<script>([\s\S]*?)<\/script>/g)) { try { new Function(m[1]); } catch (e) { ok = false; console.log('ERRO JS', e.message); } }
console.log(ok ? 'ok js' : 'falhou', h.length);

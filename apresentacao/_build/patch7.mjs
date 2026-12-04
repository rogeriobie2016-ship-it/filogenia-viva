// Rodada 8: UFC na capa, capas dos livros nos pilares, slide de citação antes dos próximos passos.
// Uso: node _build/patch7.mjs index.html   (depois de patch6.mjs)
import fs from 'node:fs';
const f = process.argv[2];
let h = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (!h.includes(a)) { console.log('NAO ACHEI:', a.slice(0, 70)); return; } h = h.replace(a, () => b); };

// capa: filiação do Rogério
rep('Antônio Rogério Bié de Moura <span class="ref" style="font-size:22px">(Arizona State University)</span>', 'Antônio Rogério Bié de Moura <span class="ref" style="font-size:22px">(Arizona State University · Universidade Federal do Ceará, UFC)</span>');

// capas dos livros nos pilares
rep('<div><span>Pilar 1 · Krenak, 2019</span>', '<div><img class="capa" src="assets/livro-krenak-2019.webp" alt="Capa do livro Ideias para adiar o fim do mundo, de Ailton Krenak"><span>Pilar 1 · Krenak, 2019</span>');
rep('<div><span>Pilar 3 · Escobar, 2018</span>', '<div><img class="capa" src="assets/livro-escobar-2018.webp" alt="Capa do livro Designs for the Pluriverse, de Arturo Escobar"><span>Pilar 3 · Escobar, 2018</span>');
rep('<p class="abs" style="left:74px;top:745px;width:790px;font-size:22px;line-height:1.3;border-top:2px solid var(--tinta);padding-top:12px"><b>CLPI e princípios CARE:</b> <span id="care"></span></p>', '<p class="abs" style="left:74px;top:742px;width:790px;font-size:21px;line-height:1.26;border-top:2px solid var(--tinta);padding-top:8px"><b>CLPI e princípios CARE:</b> <span id="care"></span><span class="ref" style="font-size:13px;display:block;margin-top:3px">Capas: Companhia das Letras (2019) e Duke University Press (2018).</span></p>');

// slide de citação
const LF = 'M0 0C14-26 52-34 84-18C58 6 22 10 0 0Z', PAL = ['#23513a', '#2f6a4b', '#23513a', '#e2a22b', '#23513a', '#2f6a4b', '#a63a22'];
let coroa = '';
for (let k = 0; k < 30; k++) { const a = k * 12, r = 205 + (k % 2) * 26, x = 280 + r * Math.cos(a * Math.PI / 180), y = 280 + r * Math.sin(a * Math.PI / 180); coroa += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a + 62}) scale(${(1.05 + (k % 3) * .12).toFixed(2)})"><path class="fo" d="${LF}" fill="${PAL[k % 7]}" stroke="#16130e" stroke-width="1.6" style="animation-delay:-${((k % 9) / 5).toFixed(2)}s"/></g>`; }
{
  const m = '<!-- 11 PRÓXIMOS PASSOS -->', i = h.indexOf(m);
  if (i < 0) console.log('NAO ACHEI proximos passos');
  h = h.slice(0, i) + `<!-- 10c CITAÇÃO -->
<section class="sl cit" data-i="10c">
  <p class="abs ref" style="left:74px;top:140px;font-size:18px">Para fechar · uma voz da Amazônia</p>
  <div class="abs asp" aria-hidden="true">“</div>
  <blockquote class="abs" style="left:150px;top:268px;width:1060px;margin:0">Os povos indígenas estão na linha de frente da emergência climática</blockquote>
  <p class="abs" style="left:154px;top:668px;width:1010px;font-size:36px;line-height:1.22">Por isso, ela pede que estejam no centro das decisões.<br><b>Colaborar começa por decidir junto.</b></p>
  <p class="abs ref" style="left:154px;top:812px;width:1050px;font-size:18px;line-height:1.6">Txai Suruí, povo Paiter Suruí (Rondônia) · abertura da COP26, Glasgow, 2021<br><a href="https://blogs.correiobraziliense.com.br/aricunha/digna-e-legitima-representante-dos-brasileiros-na-cop26/" target="_blank" rel="noopener">Discurso reproduzido no Correio Braziliense</a></p>
  <svg class="abs" style="left:1270px;top:232px;width:560px;height:560px" viewBox="0 0 560 560" aria-hidden="true">${coroa}<text x="280" y="262" text-anchor="middle">comunidade</text><text x="280" y="292" text-anchor="middle">colaboração</text><text x="280" y="322" text-anchor="middle">escuta</text></svg>
</section>

` + h.slice(i);
  const s = " {steps:2,t:'0:15',cam:s=>[COVER,0],n:'Próximos passos", k = h.indexOf(s);
  if (k < 0) console.log('NAO ACHEI parada final');
  h = h.slice(0, k) + " {steps:0,t:'0:20',cam:()=>[FULL,0],n:'Citação de Txai Suruí, do povo Paiter Suruí, na abertura da COP26 (2021). Ligue com a proposta: escuta com comunidades, CLPI e decidir junto. Depois, próximos passos.'},\n" + h.slice(k);
  rep("i===12&&st===2", "i===13&&st===2");
  rep('" / 13 · Filogenia Viva"', '" / 14 · Filogenia Viva"');
  const ci = h.lastIndexOf('</style>');
  h = h.slice(0, ci) + `.pilares img.capa{float:right;width:86px;height:128px;object-fit:cover;margin:2px 0 6px 14px;border:2px solid var(--tinta);box-shadow:4px 4px 0 var(--tinta)}
.cit blockquote{font:italic 500 88px/1.06 var(--f-display);letter-spacing:-.01em;color:var(--tinta)}
.cit .asp{left:60px;top:150px;font:500 300px/1 var(--f-display);color:var(--terra);height:200px}
.cit svg text{font:500 19px var(--f-mono);letter-spacing:.14em;text-transform:uppercase;fill:var(--terra-txt)}
` + h.slice(ci);
}
if (/[—–]/.test(h)) console.log('AVISO: travessao');
fs.writeFileSync(f, h);
let ok = true; for (const m of h.matchAll(/<script>([\s\S]*?)<\/script>/g)) { try { new Function(m[1]); } catch (e) { ok = false; console.log('ERRO JS', e.message); } }
console.log(ok ? 'ok js' : 'falhou', h.length, 'slides', (h.match(/<section class="sl/g) || []).length, 'paradas', (h.match(/^ \{steps:/gm) || []).length);

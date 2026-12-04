// Rodada 5: chamada final "Vamos conversar e colaborar" e seletor de referências (Atlas + jogos) no slide de mídias.
// Uso: node _build/patch4.mjs index.html   (depois de patch3.mjs)
import fs from 'node:fs';
const f = process.argv[2];
let h = fs.readFileSync(f, 'utf8');
const cut = (ini, fim, novo) => { const i = h.indexOf(ini), j = h.indexOf(fim, i); if (i < 0 || j < 0) { console.log('NAO ACHEI:', ini.slice(0, 60)); return; } h = h.slice(0, i) + novo + h.slice(j); };

h = h.split('O que vocês mudariam antes de consolidarmos a proposta?').join('Vamos conversar e colaborar');

{ const i = h.lastIndexOf('</style>'); h = h.slice(0, i) + `.tb{font-size:14px!important;padding:5px 11px!important;letter-spacing:.06em!important}\n#refs{display:flex;gap:8px}\n` + h.slice(i); }

cut('<p class="abs ref" style="left:70px;top:538px;width:840px;font-size:17px">', '<iframe id="atlas"', `<div class="abs" id="refs" style="left:70px;top:530px;width:860px">
    <button class="tb" data-ref="atlas" aria-pressed="true">Atlas</button>
    <button class="tb" data-ref="midiando" aria-pressed="false">Midiando</button>
    <button class="tb" data-ref="huni" aria-pressed="false">Huni Kuin</button>
    <button class="tb" data-ref="arida" aria-pressed="false">Árida</button>
    <button class="tb" data-ref="onu" aria-pressed="false">ONU</button>
    <button class="tb" data-ref="never" aria-pressed="false">Never Alone</button>
  </div>
  `);
cut('<div class="abs" style="left:640px;top:572px;width:280px;font-size:21px;line-height:1.28">', '<p class="abs ref" style="left:960px;top:538px', `<div class="abs" id="refTx" style="left:640px;top:572px;width:285px;font-size:20px;line-height:1.27"></div>
  `);

const js = `<script>
{const R={
 atlas:['https://www.youtube-nocookie.com/embed/sDGVry0uioA?rel=0','<p><b><a href="https://www.media.mit.edu/projects/imaginary-atlas/overview/" target="_blank" rel="noopener">Atlas Imaginário, Amazônia</a></b></p><p>Instalação imersiva de Gabriela Bilá, do MIT Media Lab, em turnê pelo mundo.</p><p>Nossa referência para a árvore projetada no espaço.</p>'],
 midiando:['https://rogeriobie2016-ship-it.github.io/midiando-jogos/','<p><b><a href="https://rogeriobie2016-ship-it.github.io/midiando-jogos/" target="_blank" rel="noopener">Midiando Jogos</a></b></p><p>Jogos de educação midiática do projeto de extensão Midiando (UFC), em protótipo.</p><p>Jogável aqui mesmo, no navegador.</p>'],
 huni:['https://www.youtube-nocookie.com/embed/Y0l7KV_OACE?rel=0','<p><b><a href="https://www.youtube.com/watch?v=Y0l7KV_OACE" target="_blank" rel="noopener">Huni Kuin: Yube Baitana</a></b></p><p>Jogo de plataforma sobre histórias ancestrais do povo Huni Kuin, feito com as comunidades do Rio Jordão.</p>'],
 arida:['https://www.youtube-nocookie.com/embed/M_9eHBGBJA0?rel=0','<p><b><a href="https://www.youtube.com/watch?v=M_9eHBGBJA0" target="_blank" rel="noopener">Árida: Backland\\'s Awakening</a></b></p><p>Semiárido: sobrevivência e aventura no sertão, do estúdio baiano Aoca Game Lab.</p>'],
 onu:['https://www.youtube-nocookie.com/embed/YfsKjATOW7s?rel=0','<p><b><a href="https://www.youtube.com/watch?v=YfsKjATOW7s" target="_blank" rel="noopener">Mission 1.5</a></b></p><p>ONU: jogo online do PNUD com a Playmob, em que o jogador vota em ações pelo clima.</p>'],
 never:['https://www.youtube-nocookie.com/embed/7w69racK9AA?rel=0','<p><b><a href="https://www.youtube.com/watch?v=7w69racK9AA" target="_blank" rel="noopener">Never Alone (Kisima Ingitchuna)</a></b></p><p>Jogo feito em parceria com a comunidade nativa do Alasca.</p>']};
 const fr=document.getElementById('atlas'),tx=document.getElementById('refTx'),bs=[...document.querySelectorAll('#refs button')];
 const set=k=>{tx.innerHTML=R[k][1];if(fr.src!==R[k][0])fr.src=R[k][0];bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.ref===k))};
 bs.forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();set(b.dataset.ref);b.blur()}));
 tx.innerHTML=R.atlas[1];
}
</script>
`;
{ const i = h.lastIndexOf('</body>'); h = h.slice(0, i) + js + h.slice(i); }
if (/[—–]/.test(h)) console.log('AVISO: travessao');
fs.writeFileSync(f, h);
let ok = true; for (const m of h.matchAll(/<script>([\s\S]*?)<\/script>/g)) { try { new Function(m[1]); } catch (e) { ok = false; console.log('ERRO JS', e.message); } }
console.log(ok ? 'ok js' : 'falhou', h.length, 'refs', (h.match(/data-ref=/g) || []).length, 'conversar', (h.match(/Vamos conversar e colaborar/g) || []).length);

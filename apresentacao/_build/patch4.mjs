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

// ---------- slide de referências: projetos que conversam ----------
const yt = id => 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0&autoplay=1';
const th = id => 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
const REFS = [
  ['Amazônia · povo Huni Kuin', 'Huni Kuin: Yube Baitana', 'Jogo de plataforma com histórias ancestrais do povo Huni Kuin, feito com as comunidades do Rio Jordão.', yt('Y0l7KV_OACE'), th('Y0l7KV_OACE')],
  ['Semiárido · Bahia', 'Árida: Backland\'s Awakening', 'Sobrevivência e aventura no sertão, do estúdio baiano Aoca Game Lab.', yt('M_9eHBGBJA0'), th('M_9eHBGBJA0')],
  ['ONU · PNUD', 'Mission 1.5', 'Jogo online do PNUD com a Playmob: o jogador vota em ações pelo clima.', yt('YfsKjATOW7s'), th('YfsKjATOW7s')],
  ['Instalação imersiva · MIT Media Lab', 'Atlas Imaginário, Amazônia', 'De Gabriela Bilá, em turnê pelo mundo. Referência de projection mapping.', yt('sDGVry0uioA'), th('sDGVry0uioA')],
  ['Alasca · feito com a comunidade', 'Never Alone (Kisima Ingitchuna)', 'Jogo feito em parceria com a comunidade nativa do Alasca.', yt('7w69racK9AA'), th('7w69racK9AA')],
  ['Ceará · UFC', 'Midiando Jogos', 'Jogos de educação midiática do projeto de extensão Midiando, em protótipo. Jogável no navegador.', 'https://rogeriobie2016-ship-it.github.io/midiando-jogos/', 'assets/ref-midiando.jpg']
];
const cards = REFS.map(r => `<div class="rc" tabindex="0" role="button" data-v="${r[3]}"><div class="th"><img src="${r[4]}" alt="" loading="lazy"></div><div class="bd"><span>${r[0]}</span><strong>${r[1]}</strong>${r[2]}</div></div>`).join('\n    ');
{
  const m = '<!-- 11 PRÓXIMOS PASSOS -->', i = h.indexOf(m);
  if (i < 0) console.log('NAO ACHEI proximos passos');
  h = h.slice(0, i) + `<!-- 10b REFERÊNCIAS -->
<section class="sl" data-i="10b">
  <h2 class="abs" style="left:70px;top:126px">Projetos que conversam com o nosso</h2>
  <p class="abs ref" style="left:1100px;top:166px;width:750px;text-align:right;font-size:17px">Referências · clique em um card para assistir</p>
  <div class="abs refs" style="left:70px;top:224px;width:1780px">
    ${cards}
  </div>
</section>

` + h.slice(i);
  const s = " {steps:2,t:'0:15',cam:s=>[COVER,0],n:'Próximos passos", k = h.indexOf(s);
  if (k < 0) console.log('NAO ACHEI parada final');
  h = h.slice(0, k) + " {steps:0,t:'0:30',cam:()=>[FULL,0],n:'Referências, projetos que conversam com o nosso: Huni Kuin (Amazônia), Árida (semiárido), Mission 1.5 (ONU, PNUD), Atlas Imaginário (MIT Media Lab), Never Alone (Alasca) e Midiando Jogos (UFC). Clique em um card para abrir o vídeo; Esc ou clique fora fecha.'},\n" + h.slice(k);
  if (!h.includes("i===11&&st===2")) console.log('NAO ACHEI gancho fim');
  h = h.replace("i===11&&st===2", "i===12&&st===2");
  h = h.replace('" / 12 · Filogenia Viva"', '" / 13 · Filogenia Viva"');
  h = h.replace('e a pergunta ao GT: o que vocês mudariam antes de consolidarmos a proposta?', 'e o convite: vamos conversar e colaborar.');
  const fi = h.indexOf('<div id="ficha"');
  h = h.slice(0, fi) + '<div id="lb"><span>Esc fecha</span><iframe id="lbf" title="Vídeo de referência" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>\n' + h.slice(fi);
  const ci = h.lastIndexOf('</style>');
  h = h.slice(0, ci) + `.refs{display:grid;grid-template-columns:repeat(3,1fr);gap:28px 30px}
.rc{background:var(--claro);border:2px solid var(--tinta);box-shadow:7px 7px 0 var(--c,var(--terra));cursor:pointer;transition:transform .18s,box-shadow .18s}
.rc:hover,.rc:focus-visible{transform:translate(-3px,-3px);box-shadow:11px 11px 0 var(--c,var(--terra));outline:0}
.rc:nth-child(2){--c:var(--mel)}.rc:nth-child(3){--c:var(--mata)}.rc:nth-child(4){--c:var(--mata)}.rc:nth-child(5){--c:var(--galho2)}.rc:nth-child(6){--c:var(--tinta)}
.rc .th{height:205px;position:relative;overflow:hidden;border-bottom:2px solid var(--tinta);background:#111}
.rc .th img{width:100%;height:100%;object-fit:cover;display:block}
.rc .th::after{content:"";position:absolute;left:16px;bottom:14px;width:52px;height:52px;border-radius:50%;background:var(--mel);border:2px solid var(--tinta)}
.rc .th::before{content:"";position:absolute;left:36px;bottom:29px;z-index:1;border-left:18px solid var(--tinta);border-top:12px solid transparent;border-bottom:12px solid transparent}
.rc .bd{padding:11px 18px 14px;font-size:19px;line-height:1.25}
.rc .bd span{display:block;font:500 14px var(--f-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--terra-txt)}
.rc .bd strong{display:block;font:500 31px/1.05 var(--f-display);margin:4px 0 5px}
#lb{position:absolute;inset:0;background:rgba(22,19,14,.86);z-index:60;display:none;align-items:center;justify-content:center}
#lb.on{display:flex}
#lb iframe{width:1440px;height:810px;background:#111;box-shadow:12px 12px 0 var(--mel)}
#lb span{position:absolute;right:60px;top:44px;font:500 18px var(--f-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--claro)}
` + h.slice(ci);
}

// ---------- capa: clique no ninho solta um enxame que cobre a tela e troca de slide ----------
cut('function voa(){', "$('capaNinho').addEventListener('click',voa);", `function voa(){if(voa.on)return;if(RM){if(cur===0)next();return}voa.on=1;buzz();
 const NS='http://www.w3.org/2000/svg',sv=document.createElementNS(NS,'svg');sv.setAttribute('viewBox','0 0 1920 1080');sv.id='enx';
 const bg=document.createElementNS(NS,'rect');bg.setAttribute('width',1920);bg.setAttribute('height',1080);bg.setAttribute('fill','#e2a22b');bg.style.opacity=0;bg.style.transition='opacity .55s ease-in .5s';sv.appendChild(bg);
 $('stage').appendChild(sv);const ws=[];
 for(let k=0;k<120;k++){const r=Math.random()*360,w=wasp(sv,0,0,0,1);w.removeAttribute('transform');
  w.style.transform='translate(1552px,800px) rotate('+r+'deg) scale(.15)';
  w.style.transition='transform '+(.55+Math.random()*.6)+'s cubic-bezier(.3,0,.2,1) '+(Math.random()*.4)+'s';
  ws.push([w,-60+Math.random()*2040,-60+Math.random()*1200,r+(Math.random()*240-120),1+Math.random()*1.7])}
 sv.getBoundingClientRect();
 requestAnimationFrame(()=>requestAnimationFrame(()=>{bg.style.opacity=1;ws.forEach(a=>{a[0].style.transform='translate('+a[1]+'px,'+a[2]+'px) rotate('+a[3]+'deg) scale('+a[4]+')'})}));
 setTimeout(()=>{if(cur===0)next()},1300);
 setTimeout(()=>{sv.style.transition='opacity .7s ease-out,transform .7s ease-in';sv.style.opacity=0;sv.style.transform='scale(1.35)'},1550);
 setTimeout(()=>{sv.remove();voa.on=0},2350)}
`);
{ const ci = h.lastIndexOf('</style>'); h = h.slice(0, ci) + `#enx{position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:50;pointer-events:none;transform-origin:50% 50%}
#enx .wg{animation:flap .08s linear infinite alternate}
#capaNinho text{animation:pulse 1.8s ease-in-out infinite;transform-box:fill-box;transform-origin:100% 50%}
` + h.slice(ci); }

const js = `<script>
{const lb=document.getElementById('lb'),lf=document.getElementById('lbf');
 const fecha=()=>{lb.classList.remove('on');lf.src='about:blank'};
 document.querySelectorAll('.rc').forEach(c=>{const abre=()=>{lf.src=c.dataset.v;lb.classList.add('on');c.blur()};c.addEventListener('click',abre);c.addEventListener('keydown',e=>{if(e.key==='Enter'){e.stopPropagation();abre()}})});
 lb.addEventListener('click',fecha);
 window.addEventListener('keydown',e=>{if(lb.classList.contains('on')){fecha();if(e.key==='Escape'){e.stopPropagation();e.preventDefault()}}},true);
}
</script>
<script>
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

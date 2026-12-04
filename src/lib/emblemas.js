// Emblemas dos cinco jogos, desenhados em SVG no código.
// Mesmo traço da capa: mancha de cor fora de registro e contorno a nanquim.

const T = 'fill="none" stroke="var(--tinta)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
const mancha = (conteudo) => `<g class="emb-cor" style="mix-blend-mode:multiply">${conteudo}</g>`;

const DESENHOS = {
  // um galho que se bifurca três vezes
  arvore: () => {
    const ramos = 'M8,60 H32 M32,60 C32,30 46,28 58,28 M32,60 C32,90 46,92 58,92 ' +
      'M58,28 C58,13 76,12 100,12 M58,28 C58,43 76,44 100,44 M58,92 C58,77 76,76 100,76 M58,92 C58,107 76,108 100,108';
    return `<path d="${ramos}" fill="none" stroke="var(--terra)" stroke-width="7" stroke-linecap="round"/>` +
      '<g fill="var(--mel)" stroke="var(--tinta)" stroke-width="2.2"><circle cx="32" cy="60" r="7"/><circle cx="58" cy="28" r="7"/><circle cx="58" cy="92" r="7"/></g>' +
      '<g fill="var(--claro)" stroke="var(--tinta)" stroke-width="2.2"><circle cx="100" cy="12" r="5"/><circle cx="100" cy="44" r="5"/><circle cx="100" cy="76" r="5"/><circle cx="100" cy="108" r="5"/></g>';
  },
  // o ninho da caba-tatu: envelope de papel com costelas, preso a um galho
  ninho: () => {
    const corpo = 'M40,22 C29,46 29,82 43,102 C51,112 69,112 77,102 C91,82 91,46 80,22Z';
    let costelas = '';
    for (let y = 34; y <= 94; y += 12) {
      const a = y < 46 ? 37 : y > 86 ? 39 : 33;
      costelas += `M${a},${y} Q60,${y + 9} ${120 - a},${y} `;
    }
    return mancha(`<path d="${corpo}" fill="var(--mel)"/>`) +
      `<g ${T}><path d="M6,24 C36,12 82,12 114,20" stroke-width="5"/><path d="${corpo}" fill="none"/><path d="${costelas}" stroke-width="1.4"/></g>` +
      '<ellipse cx="60" cy="106" rx="6" ry="3" fill="var(--tinta)"/>';
  },
  // duas etiquetas de coleção, com barbante
  etiquetas: () => {
    const etiqueta = (x, y, giro, cor) =>
      `<g transform="rotate(${giro} ${x + 34} ${y + 19})">` +
      mancha(`<rect x="${x}" y="${y}" width="68" height="38" fill="${cor}"/>`) +
      `<g ${T}><rect x="${x}" y="${y}" width="68" height="38" fill="none"/><circle cx="${x + 9}" cy="${y + 19}" r="3"/>` +
      `<path d="M${x + 20},${y + 12} H${x + 58} M${x + 20},${y + 20} H${x + 50} M${x + 20},${y + 28} H${x + 54}" stroke-width="1.6"/></g></g>`;
    return `<path d="M22,40 C10,24 30,6 52,10 M40,84 C18,82 12,62 22,40" ${T} stroke-width="1.4"/>` +
      etiqueta(16, 22, -7, 'var(--terra)') + etiqueta(34, 66, 5, 'var(--mel)');
  },
  // duas cartas: uma com a célula do ninho, outra com o inseto
  cartas: () => {
    const carta = (x, y, giro, cor, miolo) =>
      `<g transform="rotate(${giro} ${x + 23} ${y + 33})">` +
      mancha(`<rect x="${x}" y="${y}" width="46" height="66" fill="${cor}"/>`) +
      `<g ${T}><rect x="${x}" y="${y}" width="46" height="66" fill="var(--claro)" fill-opacity=".001"/>${miolo(x + 23, y + 33)}</g></g>`;
    const celula = (cx, cy) =>
      `<path d="M${cx},${cy - 14} L${cx + 12},${cy - 7} V${cy + 7} L${cx},${cy + 14} L${cx - 12},${cy + 7} V${cy - 7}Z" stroke-width="1.8"/>`;
    const inseto = (cx, cy) =>
      `<ellipse cx="${cx}" cy="${cy - 10}" rx="5" ry="4" stroke-width="1.8"/><ellipse cx="${cx}" cy="${cy + 6}" rx="6" ry="11" stroke-width="1.8"/>` +
      `<path d="M${cx - 5},${cy - 2} L${cx - 16},${cy - 8} M${cx + 5},${cy - 2} L${cx + 16},${cy - 8} M${cx - 6},${cy + 6} L${cx - 15},${cy + 10} M${cx + 6},${cy + 6} L${cx + 15},${cy + 10}" stroke-width="1.4"/>`;
    return carta(16, 22, -10, 'var(--mel)', celula) + carta(58, 30, 8, 'var(--terra)', inseto);
  },
  // o relógio climático: um setor de tempo já gasto
  relogio: () => {
    let marcas = '';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2, c = Math.sin(a), s = -Math.cos(a);
      const r1 = i % 3 === 0 ? 33 : 37;
      marcas += `M${(60 + c * r1).toFixed(1)},${(62 + s * r1).toFixed(1)} L${(60 + c * 42).toFixed(1)},${(62 + s * 42).toFixed(1)} `;
    }
    return mancha('<path d="M60,62 L60,20 A42,42 0 0 1 96.4,83Z" fill="var(--terra)"/>') +
      `<g ${T}><circle cx="60" cy="62" r="46"/><path d="${marcas}" stroke-width="1.6"/>` +
      '<path d="M60,62 L60,26 M60,62 L92,80" stroke-width="3"/><path d="M52,10 H68 M60,10 V16"/></g>' +
      '<circle cx="60" cy="62" r="4" fill="var(--tinta)"/>';
  },
};

/** Emblema decorativo de um jogo. O nome do jogo fica sempre no texto ao lado. */
export function emblema(k) {
  const desenho = DESENHOS[k] ? DESENHOS[k]() : '';
  return `<svg viewBox="0 0 120 120" class="emblema" aria-hidden="true" focusable="false">${desenho}</svg>`;
}

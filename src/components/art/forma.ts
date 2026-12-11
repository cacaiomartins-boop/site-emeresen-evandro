// Formas feitas por código: pedras, rosas e folhas. Nada aqui é imagem pronta.

export const n = (v: number) => v.toFixed(1);

/** Sorteio fixo (sempre o mesmo resultado para a mesma semente). */
export function sorteio(semente: number) {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type P = [number, number];

// curva fechada e macia passando por todos os pontos
function curvaFechada(pts: P[]) {
  const L = pts.length;
  let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 0; i < L; i++) {
    const p0 = pts[(i - 1 + L) % L];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % L];
    const p3 = pts[(i + 2) % L];
    const c1: P = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: P = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${n(c1[0])} ${n(c1[1])} ${n(c2[0])} ${n(c2[1])} ${n(p2[0])} ${n(p2[1])}`;
  }
  return d + " Z";
}

/** Pedra: contorno orgânico, um pouco achatado embaixo. */
export function pedraPath(cx: number, cy: number, rx: number, ry: number, semente: number, pontos = 11, irregular = 0.15) {
  const r = sorteio(semente);
  const pts: P[] = [];
  for (let i = 0; i < pontos; i++) {
    const a = (i / pontos) * Math.PI * 2;
    const k = 1 + (r() - 0.5) * 2 * irregular;
    const y = Math.sin(a);
    pts.push([cx + Math.cos(a) * rx * k, cy + y * ry * k * (y > 0 ? 0.82 : 1)]);
  }
  return curvaFechada(pts);
}

/** Linhas de camada dentro da pedra (dão peso e textura). */
export function veiosPedra(cx: number, cy: number, rx: number, ry: number, semente: number) {
  const r = sorteio(semente * 7 + 3);
  const a = (r() - 0.5) * ry * 0.5;
  const b = (r() - 0.5) * ry * 0.5;
  return [
    `M${n(cx - rx * 0.58)} ${n(cy - ry * 0.18 + a)} Q ${n(cx - rx * 0.05)} ${n(cy - ry * 0.62 + a)} ${n(cx + rx * 0.5)} ${n(cy - ry * 0.22 + b)}`,
    `M${n(cx - rx * 0.1)} ${n(cy + ry * 0.34 + b)} Q ${n(cx + rx * 0.28)} ${n(cy + ry * 0.12 + a)} ${n(cx + rx * 0.62)} ${n(cy + ry * 0.3 + a)}`,
  ];
}

// escalopado de 5 pétalas (o contorno da rosa vista de frente)
function escalopado(R: number, giro: number, fundo: number) {
  let d = "";
  const passos = 150;
  for (let i = 0; i <= passos; i++) {
    const t = (i / passos) * Math.PI * 2;
    const r = R * (1 - fundo + fundo * Math.abs(Math.cos(2.5 * (t - giro))));
    d += `${i ? "L" : "M"}${n(Math.cos(t) * r)} ${n(Math.sin(t) * r)}`;
  }
  return d + "Z";
}

function espiral(R: number, voltas: number) {
  let d = "";
  const passos = 120;
  for (let i = 0; i <= passos; i++) {
    const u = i / passos;
    const t = u * Math.PI * 2 * voltas;
    const r = R * (0.07 + 0.36 * u);
    d += `${i ? "L" : "M"}${n(Math.cos(t) * r)} ${n(Math.sin(t) * r * 0.94)}`;
  }
  return d;
}

/** Rosa centrada em (0,0): pétalas de fora, pétalas do meio e miolo em espiral. */
export function rosaFormas(R: number, giro = 0) {
  return {
    fora: escalopado(R, giro, 0.2),
    meio: escalopado(R * 0.64, giro + Math.PI / 5, 0.26),
    miolo: espiral(R, 2.3),
  };
}

/** Folha pontuda, saindo de (0,0) para a direita. */
export const folhaPath = (l: number) =>
  `M0 0 C ${n(l * 0.2)} ${n(-l * 0.21)}, ${n(l * 0.72)} ${n(-l * 0.21)}, ${n(l)} 0 C ${n(l * 0.72)} ${n(l * 0.21)}, ${n(l * 0.2)} ${n(l * 0.21)}, 0 0 Z`;

export const nervura = (l: number) => `M${n(l * 0.08)} 0 Q ${n(l * 0.45)} ${n(-l * 0.06)}, ${n(l * 0.78)} 0`;

// curva quadrática (início, controle, fim)
export const bez = (a: number, b: number, c: number, t: number) => (1 - t) ** 2 * a + 2 * (1 - t) * t * b + t * t * c;
export const der = (a: number, b: number, c: number, t: number) => 2 * (1 - t) * (b - a) + 2 * t * (c - b);

export const suave = (v: number) => {
  const x = Math.min(1, Math.max(0, v));
  return x * x * (3 - 2 * x);
};
export const limite = (v: number) => Math.min(1, Math.max(0, v));
/** Chega passando um pouco do ponto e assenta (como flor que abre). */
export const brotar = (v: number) => {
  const x = limite(v);
  const c = 1.9;
  return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2;
};

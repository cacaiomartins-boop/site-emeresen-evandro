import type { RefObject } from "react";
import { gsap } from "../../motion/gsap";
import { brotar, limite, suave, n } from "./forma";
import { Folha, Pedra, Rosa } from "./Pecas";

/**
 * A figura da metáfora: pedras empilhadas (p = 0) que se espalham como pedras de passagem
 * enquanto uma roseira cresce e floresce (p = 1). O valor p é controlado de fora (rolagem ou tempo).
 */
export type PedrasApi = { set: (p: number) => void };

type St = { sx: number; sy: number; rx: number; ry: number; rot: number; ex: number; ey: number; er: number; es: number; s: number };
const PEDRAS: St[] = [
  { sx: 250, sy: 350, rx: 88, ry: 34, rot: -2, ex: 62, ey: 388, er: -4, es: 0.62, s: 11 },
  { sx: 330, sy: 358, rx: 58, ry: 24, rot: 4, ex: 450, ey: 386, er: 6, es: 0.7, s: 12 },
  { sx: 175, sy: 356, rx: 56, ry: 26, rot: -5, ex: 138, ey: 394, er: 3, es: 0.62, s: 13 },
  { sx: 232, sy: 312, rx: 66, ry: 27, rot: 6, ex: 372, ey: 394, er: -5, es: 0.6, s: 14 },
  { sx: 298, sy: 318, rx: 48, ry: 22, rot: -8, ex: 205, ey: 397, er: 8, es: 0.55, s: 15 },
  { sx: 252, sy: 278, rx: 46, ry: 22, rot: 10, ex: 300, ey: 398, er: -3, es: 0.5, s: 16 },
  { sx: 226, sy: 245, rx: 34, ry: 17, rot: -12, ex: 106, ey: 372, er: 14, es: 0.55, s: 17 },
  { sx: 270, sy: 222, rx: 24, ry: 13, rot: 15, ex: 418, ey: 372, er: -12, es: 0.6, s: 18 },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const janela = (p: number, a: number, b: number) => limite((p - a) / (b - a));

function pedraT(i: number, p: number) {
  const s = PEDRAS[i];
  const u = suave(janela(p, 0.02 + i * 0.025, 0.5 + i * 0.02));
  const x = lerp(s.sx, s.ex, u);
  const y = lerp(s.sy, s.ey, u) - Math.sin(u * Math.PI) * 26;
  const sc = lerp(1, s.es, u);
  return `translate(${n(x)} ${n(y)}) rotate(${n(lerp(s.rot, s.er, u))}) scale(${n(sc)})`;
}

const HASTES = [
  { d: "M258 380 C 250 300, 292 240, 262 160 C 246 112, 270 80, 258 50", a: 0.3, b: 0.72 },
  { d: "M266 236 C 226 224, 190 204, 162 168", a: 0.5, b: 0.74 },
  { d: "M270 196 C 320 186, 356 158, 374 120", a: 0.52, b: 0.78 },
  { d: "M256 318 C 300 312, 340 298, 382 262", a: 0.4, b: 0.64 },
  { d: "M252 336 C 212 326, 172 320, 132 292", a: 0.42, b: 0.66 },
];
const FLORES = [
  { x: 258, y: 46, R: 36, g: 0.2, a: 0.74, b: 0.97 },
  { x: 160, y: 164, R: 25, g: 1.1, a: 0.7, b: 0.92 },
  { x: 376, y: 114, R: 29, g: 2.0, a: 0.72, b: 0.95 },
  { x: 384, y: 258, R: 22, g: 0.7, a: 0.62, b: 0.86 },
  { x: 128, y: 288, R: 19, g: 1.6, a: 0.64, b: 0.88 },
];
const FOLHAS = [
  { x: 256, y: 332, g: -152, l: 36, a: 0.38, b: 0.58 },
  { x: 262, y: 292, g: -30, l: 36, a: 0.42, b: 0.62 },
  { x: 276, y: 240, g: -150, l: 34, a: 0.5, b: 0.68 },
  { x: 268, y: 198, g: -28, l: 32, a: 0.54, b: 0.72 },
  { x: 252, y: 140, g: -152, l: 30, a: 0.6, b: 0.76 },
  { x: 264, y: 104, g: -30, l: 28, a: 0.64, b: 0.8 },
  { x: 214, y: 214, g: -158, l: 28, a: 0.56, b: 0.72 },
  { x: 328, y: 172, g: -36, l: 28, a: 0.6, b: 0.76 },
  { x: 318, y: 300, g: -44, l: 26, a: 0.5, b: 0.68 },
  { x: 196, y: 324, g: -170, l: 24, a: 0.52, b: 0.7 },
];

export default function Pedras({ apiRef, className = "", inicial = 1 }: { apiRef?: RefObject<PedrasApi | null>; className?: string; inicial?: number }) {
  const id = "fig-pedras";
  const aplicar = (raiz: SVGSVGElement | null, p: number) => {
    if (!raiz) return;
    raiz.querySelectorAll<SVGGElement>("[data-pedra]").forEach((el) => el.setAttribute("transform", pedraT(Number(el.dataset.pedra), p)));
    raiz.querySelectorAll<SVGPathElement>("[data-haste]").forEach((el) => {
      const h = HASTES[Number(el.dataset.haste)];
      gsap.set(el, { drawSVG: `0% ${Math.round(suave(janela(p, h.a, h.b)) * 1000) / 10}%` });
    });
    raiz.querySelectorAll<SVGGElement>("[data-flor]").forEach((el) => {
      const f = FLORES[Number(el.dataset.flor)];
      const s = brotar(janela(p, f.a, f.b));
      el.setAttribute("transform", `translate(${f.x} ${f.y}) scale(${n(Math.max(0.001, s))}) rotate(${n((1 - janela(p, f.a, f.b)) * -40)})`);
      el.setAttribute("opacity", janela(p, f.a, f.b) > 0.02 ? "1" : "0");
    });
    raiz.querySelectorAll<SVGGElement>("[data-folha]").forEach((el) => {
      const f = FOLHAS[Number(el.dataset.folha)];
      const s = suave(janela(p, f.a, f.b));
      el.setAttribute("transform", `translate(${f.x} ${f.y}) scale(${n(Math.max(0.001, s))})`);
      el.setAttribute("opacity", s > 0.02 ? "1" : "0");
    });
    const chao = raiz.querySelector<SVGPathElement>("[data-chao]");
    if (chao) gsap.set(chao, { drawSVG: `0% ${Math.round(suave(janela(p, 0.25, 0.7)) * 1000) / 10}%` });
  };

  return (
    <svg
      id={id}
      viewBox="0 0 520 420"
      className={className}
      aria-hidden="true"
      focusable="false"
      ref={(el) => {
        if (!apiRef) return;
        apiRef.current = { set: (p) => aplicar(el, p) };
        if (el && inicial !== 1) aplicar(el, inicial);
      }}
    >
      <path className="traco text-nevoa" data-chao d="M14 392 Q 260 384 506 394" opacity="0.7" />
      {HASTES.map((h, i) => (
        <path key={i} className="traco text-anil" data-haste={i} d={h.d} />
      ))}
      {FOLHAS.map((f, i) => (
        <g key={i} data-folha={i} transform={`translate(${f.x} ${f.y})`} className="text-anil">
          <Folha x={0} y={0} giro={f.g} l={f.l} />
        </g>
      ))}
      {PEDRAS.map((s, i) => (
        <g key={i} data-pedra={i} transform={pedraT(i, 1)} className="text-tinteiro">
          <Pedra cx={0} cy={0} rx={s.rx} ry={s.ry} s={s.s} />
        </g>
      ))}
      {FLORES.map((f, i) => (
        <g key={i} data-flor={i} transform={`translate(${f.x} ${f.y})`}>
          <Rosa cx={0} cy={0} R={f.R} giro={f.g} className="text-oliva" />
        </g>
      ))}
    </svg>
  );
}

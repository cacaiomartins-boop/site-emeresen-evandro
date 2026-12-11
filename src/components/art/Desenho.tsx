import type { ReactNode } from "react";
import type { DesenhoNome } from "../../data/clinic";
import { pedraPath, veiosPedra } from "./forma";
import { Folha, Rosa } from "./Pecas";

const T = (d: string, extra?: object, k?: number) => <path key={k} className="traco" d={d} {...extra} />;
const pedra = (cx: number, cy: number, rx: number, ry: number, s: number) => (
  <>
    <path d={pedraPath(cx, cy, rx, ry, s)} fill="currentColor" opacity="0.1" />
    {T(pedraPath(cx, cy, rx, ry, s))}
    {veiosPedra(cx, cy, rx, ry, s).map((d, i) => T(d, { opacity: 0.45 }, i))}
  </>
);

const desenhos: Record<DesenhoNome, ReactNode> = {
  rosa: (
    <>
      {T("M80 138 C 78 112 84 92 80 70")}
      <Folha x={80} y={112} giro={-150} l={36} />
      <Folha x={81} y={96} giro={-30} l={34} />
      <Rosa cx={80} cy={46} R={30} giro={0.3} />
      {T("M20 140 Q 80 134 140 140", { opacity: 0.5 })}
    </>
  ),
  pedras: (
    <>
      {pedra(80, 122, 52, 20, 21)}
      {pedra(66, 88, 36, 15, 22)}
      {pedra(92, 62, 24, 11, 23)}
      {T("M96 50 C 98 38 106 32 112 30 C 112 40 106 48 96 50 Z", { opacity: 0.85 })}
      {T("M94 52 C 90 40 82 34 74 33 C 76 44 84 51 94 52 Z", { opacity: 0.85 })}
    </>
  ),
  diva: (
    <>
      {T("M16 98 C 16 80 30 76 48 78 L 128 86 C 142 88 146 98 146 108 L 146 112 L 16 112 Z")}
      {T("M16 98 C 14 70 20 58 32 56 C 44 54 50 66 48 78")}
      {T("M30 112 V 132 M132 112 V 132")}
      {T("M60 84 C 76 90 100 90 124 86", { opacity: 0.6 })}
      {T("M64 98 q 8 -6 16 0 t 16 0 t 16 0 t 16 0", { opacity: 0.55 })}
      {T("M104 40 C 100 30 112 24 118 34 C 122 42 112 50 104 40 Z")}
      {T("M110 46 L 110 60", { opacity: 0.6 })}
    </>
  ),
  porta: (
    <>
      {T("M34 138 V 26 C 34 20 40 16 46 16 H 114 C 120 16 126 20 126 26 V 138")}
      {T("M24 138 H 136")}
      {T("M46 138 V 30 H 82 L 100 22 V 134 L 82 138", { opacity: 0.9 })}
      {T("M82 30 V 138", { opacity: 0.6 })}
      <circle className="traco" cx="92" cy="84" r="3.4" />
      {T("M104 40 L 126 138 M110 30 L 134 138", { opacity: 0.3 })}
      {T("M108 138 q 6 -14 14 -14", { opacity: 0.6 })}
    </>
  ),
  chave: (
    <>
      <circle className="traco" cx="52" cy="62" r="26" />
      <circle className="traco" cx="52" cy="62" r="10" />
      {T("M76 76 L 134 118 M114 104 L 124 92 M126 112 L 136 100")}
      <Folha x={36} y={32} giro={-110} l={26} />
      <Folha x={68} y={36} giro={-60} l={24} />
    </>
  ),
  ponte: (
    <>
      {T("M6 88 C 40 54 120 54 154 88")}
      {T("M6 100 C 40 66 120 66 154 100", { opacity: 0.85 })}
      {T("M6 88 V 100 M154 88 V 100")}
      {T("M46 114 C 46 88 114 88 114 114")}
      {T("M46 114 V 126 M114 114 V 126", { opacity: 0.6 })}
      {T("M10 126 q 14 -8 28 0 t 28 0 t 28 0 t 28 0 t 28 0", { opacity: 0.6 })}
      {T("M24 138 q 12 -6 24 0 t 24 0 t 24 0 t 24 0", { opacity: 0.35 })}
    </>
  ),
  lanterna: (
    <>
      {T("M62 30 C 62 14 98 14 98 30")}
      {T("M56 30 H 104 L 98 54 H 62 Z")}
      {T("M62 54 C 54 72 54 100 62 120 H 98 C 106 100 106 72 98 54")}
      {T("M62 120 L 58 130 H 102 L 98 120")}
      {T("M80 112 C 70 100 76 90 80 80 C 84 90 90 100 80 112 Z")}
      {T("M80 14 V 6", { opacity: 0.6 })}
      {T("M34 78 L 22 74 M126 78 L 138 74 M32 96 L 20 100 M128 96 L 140 100", { opacity: 0.45 })}
    </>
  ),
  janela: (
    <>
      <rect className="traco" x="38" y="20" width="84" height="114" rx="6" />
      {T("M38 77 H 80", { opacity: 0.7 })}
      {T("M80 20 L 108 12 V 120 L 80 134 Z")}
      {T("M80 77 L 108 70", { opacity: 0.6 })}
      {T("M118 52 L 142 44 M122 78 H 148 M118 104 L 142 112", { opacity: 0.4 })}
      {T("M26 134 H 134 M32 142 H 128")}
    </>
  ),
  relogio: (
    <>
      <circle className="traco" cx="80" cy="80" r="42" />
      <circle className="traco" cx="80" cy="80" r="34" opacity="0.4" />
      {T("M48 46 C 38 36 50 26 62 34")}
      {T("M112 46 C 122 36 110 26 98 34")}
      {T("M80 80 V 56 M80 80 L 96 90")}
      {T("M80 42 V 48 M80 112 V 118 M42 80 H 48 M112 80 H 118", { opacity: 0.6 })}
      {T("M58 118 L 50 134 M102 118 L 110 134")}
      {T("M22 60 L 12 56 M20 80 H 8 M138 60 L 148 56 M140 80 H 152", { opacity: 0.45 })}
    </>
  ),
  livro: (
    <>
      {T("M80 40 C 62 30 40 30 20 36 V 122 C 40 116 62 118 80 128 C 98 118 120 116 140 122 V 36 C 120 30 98 30 80 40 Z")}
      {T("M80 40 V 128")}
      {T("M32 54 C 46 50 60 52 70 58 M32 70 C 46 66 60 68 70 74 M32 86 C 46 82 60 84 70 90", { opacity: 0.55 })}
      <Rosa cx={112} cy={72} R={16} giro={0.8} />
      {T("M112 88 C 112 98 110 104 108 108", { opacity: 0.8 })}
    </>
  ),
  espelho: (
    <>
      <ellipse className="traco" cx="80" cy="64" rx="38" ry="46" />
      <ellipse className="traco" cx="80" cy="64" rx="30" ry="38" opacity="0.5" />
      {T("M80 110 V 138 M56 138 H 104")}
      {T("M64 42 C 70 36 78 34 86 36", { opacity: 0.7 })}
      <Rosa cx={80} cy={70} R={14} giro={1.2} preenche={false} />
    </>
  ),
  passos: (
    <>
      {pedra(30, 124, 22, 9, 31)}
      {pedra(66, 108, 20, 8, 32)}
      {pedra(100, 90, 18, 8, 33)}
      {pedra(130, 68, 15, 7, 34)}
      {T("M126 52 C 128 38 138 32 146 30 C 146 42 138 50 126 52 Z", { opacity: 0.85 })}
      {T("M20 30 q 10 -12 20 0 q 10 -12 20 0", { opacity: 0.6 })}
    </>
  ),
};

export default function Desenho({ nome, className = "", animar = true }: { nome: DesenhoNome; className?: string; animar?: boolean }) {
  return (
    <svg viewBox="0 0 160 150" className={className} aria-hidden="true" focusable="false" {...(animar ? { "data-desenho": "" } : {})}>
      {desenhos[nome] ?? desenhos.rosa}
    </svg>
  );
}

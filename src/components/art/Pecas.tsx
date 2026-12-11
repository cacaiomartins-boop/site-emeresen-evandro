import { folhaPath, nervura, pedraPath, veiosPedra } from "./forma";

const oliva = (rx: number, ry: number) => `M${-rx} 0 A ${rx} ${ry} 0 1 0 ${rx} 0 A ${rx} ${ry} 0 1 0 ${-rx} 0 Z`;

/** Cacho de azeitonas (oliveira, de Oliveira) desenhado em (cx, cy). Mantém o nome Rosa e a mesma assinatura dos desenhos. */
export function Rosa({ cx, cy, R, giro = 0, className = "text-oliva", preenche = true }: { cx: number; cy: number; R: number; giro?: number; className?: string; preenche?: boolean }) {
  const v = Math.sin(giro * 2.1) * 10;
  const frutos = [
    { x: -0.46, y: 0.12, r: 24 + v },
    { x: 0.44, y: 0.22, r: -22 + v },
    { x: -0.02, y: 0.62, r: 4 + v },
  ];
  return (
    <g transform={`translate(${cx} ${cy})`} className={className}>
      <path className="traco" d={`M0 ${-R * 1.05} C ${R * 0.04} ${-R * 0.7} ${-R * 0.1} ${-R * 0.4} ${-R * 0.12} ${-R * 0.1}`} />
      <path className="traco" d={`M0 ${-R * 0.62} C ${R * 0.2} ${-R * 0.46} ${R * 0.36} ${-R * 0.26} ${R * 0.42} ${R * 0.02}`} opacity="0.85" />
      {frutos.map((f, i) => (
        <g key={i} transform={`translate(${f.x * R} ${f.y * R}) rotate(${f.r})`}>
          {preenche && <path d={oliva(R * 0.32, R * 0.5)} fill="var(--color-brisa)" fillOpacity="0.7" />}
          <path className="traco" d={oliva(R * 0.32, R * 0.5)} />
          <path className="traco" d={`M${-R * 0.12} ${-R * 0.26} C ${-R * 0.18} ${-R * 0.1} ${-R * 0.16} ${R * 0.08} ${-R * 0.1} ${R * 0.2}`} opacity="0.55" />
        </g>
      ))}
    </g>
  );
}

/** Folha com nervura. */
export function Folha({ x, y, giro, l, className = "" }: { x: number; y: number; giro: number; l: number; className?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro})`} className={className}>
      <path d={folhaPath(l)} fill="currentColor" opacity="0.13" />
      <path className="traco" d={folhaPath(l)} />
      <path className="traco" d={nervura(l)} opacity="0.5" />
    </g>
  );
}

/** Pedra com contorno orgânico e veios. */
export function Pedra({ cx, cy, rx, ry, s, className = "" }: { cx: number; cy: number; rx: number; ry: number; s: number; className?: string }) {
  return (
    <g className={className}>
      <path d={pedraPath(cx, cy, rx, ry, s)} fill="currentColor" opacity="0.1" />
      <path className="traco" d={pedraPath(cx, cy, rx, ry, s)} />
      {veiosPedra(cx, cy, rx, ry, s).map((d, i) => (
        <path key={i} className="traco" d={d} opacity="0.45" />
      ))}
    </g>
  );
}

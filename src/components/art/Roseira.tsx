import { bez, der, n } from "./forma";
import { Folha, Rosa } from "./Pecas";

type P = [number, number];

/**
 * Ornamento repetível: uma haste de roseira com folhas em pares, espinhos, rosas e botões.
 * Tudo é gerado aqui; cada uso muda só os pontos a, c, b e as quantidades.
 */
export default function Roseira({
  a = [100, 296],
  c = [26, 190],
  b = [126, 40],
  folhas = 7,
  rosas = 1,
  botoes = 2,
  tam = 26,
  className = "",
  desenhar = true,
  preenche = true,
}: {
  a?: P;
  c?: P;
  b?: P;
  folhas?: number;
  rosas?: number;
  botoes?: number;
  tam?: number;
  className?: string;
  desenhar?: boolean;
  preenche?: boolean;
}) {
  const ponto = (t: number): P => [bez(a[0], c[0], b[0], t), bez(a[1], c[1], b[1], t)];
  const angulo = (t: number) => (Math.atan2(der(a[1], c[1], b[1], t), der(a[0], c[0], b[0], t)) * 180) / Math.PI;

  const fl = Array.from({ length: folhas }, (_, i) => {
    const t = 0.12 + (0.7 * i) / Math.max(1, folhas - 1);
    const lado = i % 2 ? 1 : -1;
    const [x, y] = ponto(t);
    return { x, y, giro: angulo(t) + lado * 58, l: tam * (1.5 - 0.5 * t) };
  });

  const espinhos = Array.from({ length: Math.max(0, folhas - 1) }, (_, i) => {
    const t = 0.2 + (0.62 * i) / Math.max(1, folhas - 1) + 0.04;
    const lado = i % 2 ? -1 : 1;
    const [x, y] = ponto(t);
    const g = ((angulo(t) + lado * 80) * Math.PI) / 180;
    return `M${n(x)} ${n(y)} l${n(Math.cos(g) * 6)} ${n(Math.sin(g) * 6)}`;
  });

  // rosa no topo + rosas menores em ramos curtos
  const topo = ponto(1);
  const ga = (angulo(1) * Math.PI) / 180;
  const centro: P = [topo[0] + Math.cos(ga) * tam * 0.5, topo[1] + Math.sin(ga) * tam * 0.5];
  const lateral = Array.from({ length: Math.max(0, rosas - 1) }, (_, i) => {
    const t = 0.5 + i * 0.2;
    const lado = i % 2 ? 1 : -1;
    const [x, y] = ponto(t);
    const g = ((angulo(t) + lado * 62) * Math.PI) / 180;
    const fim: P = [x + Math.cos(g) * tam * 1.9, y + Math.sin(g) * tam * 1.9];
    return { x, y, fim, R: tam * (0.62 - i * 0.08) };
  });
  const bot = Array.from({ length: botoes }, (_, i) => {
    const t = 0.34 + i * 0.26;
    const lado = i % 2 ? -1 : 1;
    const [x, y] = ponto(t);
    const g = ((angulo(t) + lado * 50) * Math.PI) / 180;
    const fim: P = [x + Math.cos(g) * tam * 1.35, y + Math.sin(g) * tam * 1.35];
    return { x, y, fim, g: (g * 180) / Math.PI };
  });

  return (
    <svg viewBox="0 0 200 300" className={className} aria-hidden="true" focusable="false" data-desenho={desenhar ? "" : undefined} overflow="visible">
      <path className="traco" d={`M${a[0]} ${a[1]} Q ${c[0]} ${c[1]} ${b[0]} ${b[1]}`} />
      {/* oliveira não tem espinhos */}
      {fl.map((f, i) => (
        <Folha key={i} {...f} />
      ))}
      {lateral.map((r, i) => (
        <g key={i}>
          <path className="traco" d={`M${n(r.x)} ${n(r.y)} Q ${n((r.x + r.fim[0]) / 2 + 6)} ${n((r.y + r.fim[1]) / 2 - 8)} ${n(r.fim[0])} ${n(r.fim[1])}`} />
          <Rosa cx={r.fim[0]} cy={r.fim[1]} R={r.R} giro={i + 1} className="text-oliva" preenche={preenche} />
        </g>
      ))}
      {bot.map((q, i) => (
        <g key={i}>
          <path className="traco" d={`M${n(q.x)} ${n(q.y)} Q ${n((q.x + q.fim[0]) / 2)} ${n((q.y + q.fim[1]) / 2 - 6)} ${n(q.fim[0])} ${n(q.fim[1])}`} />
          <g transform={`translate(${n(q.fim[0])} ${n(q.fim[1])}) rotate(${n(q.g - 90 + 90)})`}>
            <g className="text-oliva">
              <path d="M0 -9 C 6 -9 8 -1 5 4 C 3 8 -3 8 -5 4 C -8 -1 -6 -9 0 -9 Z" fill="var(--color-brisa)" fillOpacity="0.6" />
              <path className="traco" d="M0 -9 C 6 -9 8 -1 5 4 C 3 8 -3 8 -5 4 C -8 -1 -6 -9 0 -9 Z" />
              <path className="traco" d="M-3 -5 C -4 -2 -3.5 1 -2 3" opacity="0.55" />
            </g>
          </g>
        </g>
      ))}
      <Rosa cx={centro[0]} cy={centro[1]} R={tam * 0.92} giro={0.4} className="text-oliva" preenche={preenche} />
    </svg>
  );
}

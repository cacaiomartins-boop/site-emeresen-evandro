// Símbolo da marca: uma pedra de onde nasce uma oliveira.
import { pedraPath } from "./forma";

export default function Marca({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <path className="traco" d={pedraPath(32, 52, 22, 8, 4, 9, 0.1)} />
      <path className="traco" d="M32 45 C 31 36, 33 30, 32 23" />
      <path className="traco" d="M32 38 C 24 38, 19 34, 18 29 C 26 29, 31 32, 32 38 Z" />
      <path className="traco" d="M33 32 C 40 32, 45 28, 46 23 C 38 23, 34 26, 33 32 Z" />
      <g className="text-oliva">
        <path className="traco" d="M32 23 C 31 20, 28 18, 26 16" opacity="0.9" />
        <path className="traco" d="M32 23 C 33 20, 36 18, 38 16" opacity="0.9" />
        <g transform="translate(24 11) rotate(22)">
          <path className="traco" d="M-4.5 0 A 4.5 7 0 1 0 4.5 0 A 4.5 7 0 1 0 -4.5 0 Z" />
        </g>
        <g transform="translate(40 11) rotate(-22)">
          <path className="traco" d="M-4.5 0 A 4.5 7 0 1 0 4.5 0 A 4.5 7 0 1 0 -4.5 0 Z" />
        </g>
      </g>
    </svg>
  );
}

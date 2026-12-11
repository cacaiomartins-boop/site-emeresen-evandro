import { Folha, Rosa } from "./Pecas";

const T = (d: string, extra?: object) => <path className="traco" d={d} {...extra} />;

/**
 * Cena ilustrada. `modo="consultorio"`: divã, abajur, planta e janela.
 * `modo="online"`: notebook com uma rosa na tela, xícara e luz do abajur.
 */
export default function Cena({ modo = "consultorio", className = "" }: { modo?: "consultorio" | "online"; className?: string }) {
  return (
    <svg viewBox="0 0 520 440" className={className} aria-hidden="true" focusable="false" data-desenho="">
      {/* janela com moldura */}
      <g className="text-nevoa">
        {T("M70 36 H 250 C 262 36 270 44 270 56 V 250 H 50 V 56 C 50 44 58 36 70 36 Z")}
        {T("M160 36 V 250 M50 140 H 270", { opacity: 0.7 })}
        {T("M64 232 C 90 212 118 214 142 232 M178 232 C 200 214 232 216 256 232", { opacity: 0.5 })}
        {T("M30 252 H 290", { opacity: 0.9 })}
      </g>
      {/* chão */}
      {T("M10 400 H 510", { opacity: 0.55 })}
      {modo === "consultorio" ? (
        <g className="text-tinteiro" transform="translate(-40 0)">
          {/* divã */}
          {T("M110 360 C 110 330 130 322 156 324 L 392 340 C 420 342 436 356 436 376 L 436 388 L 110 388 Z")}
          {T("M110 360 C 100 300 108 262 134 256 C 158 250 170 276 156 324")}
          {T("M138 388 V 410 M404 388 V 410")}
          {T("M180 342 C 230 358 320 360 410 350", { opacity: 0.55 })}
          {T("M190 366 q 16 -10 32 0 t 32 0 t 32 0 t 32 0 t 32 0", { opacity: 0.45 })}
          {/* almofada */}
          {T("M122 300 C 140 286 170 290 176 312 C 160 322 134 320 122 300 Z", { opacity: 0.9 })}
        </g>
      ) : (
        <g className="text-tinteiro">
          {/* mesa e notebook */}
          {T("M90 360 H 430 M120 360 V 410 M400 360 V 410")}
          {T("M170 360 L 186 290 H 346 L 362 360 Z")}
          {T("M180 296 H 352", { opacity: 0.4 })}
          {T("M150 360 H 382", { opacity: 0.9 })}
          {T("M200 352 H 332", { opacity: 0.4 })}
          {/* xícara */}
          {T("M392 336 H 424 V 352 C 424 358 418 360 408 360 C 398 360 392 358 392 352 Z")}
          {T("M424 340 C 436 340 436 352 424 352", { opacity: 0.8 })}
          {T("M402 328 q 4 -8 0 -14 M412 328 q 4 -8 0 -14", { opacity: 0.5 })}
        </g>
      )}
      {modo === "online" && (
        <g transform="translate(266 322)" className="text-oliva">
          <Rosa cx={0} cy={0} R={22} giro={0.3} />
        </g>
      )}
      {/* abajur */}
      <g className="text-tinteiro">
        {T("M452 150 H 502 L 490 200 H 464 Z")}
        {T("M477 200 V 372 M456 372 H 498")}
        {T("M466 176 H 488", { opacity: 0.4 })}
        <circle cx="477" cy="190" r="46" fill="var(--color-brisa)" opacity="0.18" stroke="none" />
      </g>
      {/* planta com rosa (só no consultório; no online a rosa vive na tela) */}
      {modo === "consultorio" && (
        <g transform="translate(92 0)">
          <g className="text-tinteiro">
            {T("M312 330 H 360 L 352 396 H 320 Z")}
            {T("M312 342 H 360", { opacity: 0.5 })}
          </g>
          <g className="text-anil">
            {T("M336 330 C 334 290 342 262 336 226")}
            <Folha x={336} y={304} giro={-150} l={40} />
            <Folha x={337} y={284} giro={-28} l={38} />
            <Folha x={335} y={258} giro={-152} l={32} />
            <Folha x={336} y={240} giro={-34} l={28} />
          </g>
          <g transform="translate(336 210)" className="text-oliva">
            <Rosa cx={0} cy={0} R={22} giro={1} />
          </g>
        </g>
      )}
    </svg>
  );
}

import { useState } from "react";
import { contato, enderecos } from "../../data/clinic";
import { evento } from "../../lib/wa";

/** Mapa do Google: só se torna interativo depois do clique, para não prender a rolagem da página. */
export default function Mapa() {
  const [i, setI] = useState(0);
  const [ativo, setAtivo] = useState(false);
  const e = enderecos[i];
  const q = encodeURIComponent(e.consulta);
  const fonte = `https://www.google.com/maps?q=${q}&z=16&hl=pt-BR&output=embed`;

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Escolher o endereço">
        {enderecos.map((x, n) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={i === n}
            onClick={() => {
              setI(n);
              setAtivo(false);
            }}
            className={`min-h-[40px] cursor-pointer rounded-full border px-4 text-[14px] font-medium transition-colors ${
              i === n ? "border-creme bg-creme text-tinteiro" : "border-white/25 text-creme hover:border-creme"
            }`}
          >
            {x.nome}
          </button>
        ))}
      </div>
      <div className="relative min-h-[260px] flex-1 overflow-hidden rounded-[24px] bg-noite lg:min-h-[clamp(200px,34svh,320px)]">
        <iframe
          key={e.id}
          title={`${contato.mapa.titulo}: ${e.linha}`}
          src={fonte}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className={`absolute inset-0 h-full w-full border-0 ${ativo ? "" : "pointer-events-none"}`}
        />
        {!ativo && (
          <button
            type="button"
            onClick={() => setAtivo(true)}
            className="absolute inset-0 flex cursor-pointer items-end justify-center bg-transparent pb-4"
            aria-label={`${contato.mapa.dica}: ${e.linha}`}
          >
            <span className="rounded-full bg-tinteiro/90 px-4 py-2 text-[13px] font-medium text-creme">{contato.mapa.dica}</span>
          </button>
        )}
      </div>
      <p className="m-0 mt-3 text-[14px] leading-snug text-creme/90">
        <strong className="font-semibold">{e.linha}</strong>
        <br />
        {e.bairro}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <a
          className="botao botao-claro min-h-[42px]! px-5! py-2! text-[14px]!"
          href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => evento("como_chegar")}
        >
          {contato.mapa.comoChegar}
        </a>
        <a
          className="botao botao-linha min-h-[42px]! border-white/40! px-5! py-2! text-[14px]! text-creme!"
          href={`https://waze.com/ul?q=${q}&navigate=yes`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => evento("waze")}
        >
          {contato.mapa.waze}
        </a>
      </div>
    </div>
  );
}

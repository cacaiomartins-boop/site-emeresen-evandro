import { useRef } from "react";
import { livro } from "../../data/clinic";
import { useRevelar } from "../../motion/useRevelar";
import Encaixe from "../Encaixe";
import Roseira from "../art/Roseira";
import { IconeSeta } from "../Icones";

export default function Livro() {
  const raiz = useRef<HTMLElement>(null);
  useRevelar(raiz);
  return (
    <section ref={raiz} id="livro" className="secao fit-section overflow-hidden bg-papel">
      <Encaixe>
        <div className="container-site grid items-center gap-12 lg:grid-cols-[0.62fr_1.38fr] lg:gap-20">
          <div className="relative mx-auto w-fit" data-reveal="0.1">
            <div className="absolute -inset-x-8 -top-6 -bottom-6 rounded-[999px_999px_28px_28px] bg-brisa/45" aria-hidden="true" />
            <img
              src={livro.capa}
              width={livro.capaLargura}
              height={livro.capaAltura}
              alt={livro.capaAlt}
              loading="lazy"
              decoding="async"
              className="relative block h-[clamp(250px,50svh,430px)] w-auto rounded-[6px] shadow-[0_22px_44px_-18px_rgba(21,32,64,0.55)]"
            />
            <Roseira a={[110, 300]} c={[30, 200]} b={[130, 60]} folhas={6} rosas={2} botoes={1} tam={22} className="pointer-events-none absolute -right-16 -bottom-10 hidden w-32 text-nevoa sm:block" />
          </div>

          <div>
            <p className="chapeu m-0" data-reveal="">{livro.chapeu}</p>
            <h2 className="titulo mt-4 mb-2" data-titulo="">
              {livro.titulo[0]}
              <em>{livro.titulo[1]}</em>
            </h2>
            <p className="m-0 mb-[clamp(12px,2.2svh,24px)] font-serif text-[clamp(20px,2.4vw,26px)] text-tinteiro italic" data-reveal="">{livro.subtitulo}</p>
            {livro.texto.map((p, i) => (
              <p key={i} className="mt-0 mb-[clamp(8px,1.5svh,16px)] max-w-[44rem] text-suave" data-reveal={i * 0.08}>
                {p}
              </p>
            ))}
            <dl className="mt-[clamp(14px,2.6svh,28px)] mb-0 grid gap-x-10 sm:grid-cols-2">
              {livro.dados.map((d, i) => (
                <div key={d.rotulo} className="border-t border-linha py-[clamp(8px,1.5svh,14px)]" data-reveal={i * 0.08}>
                  <dt className="text-[11px] font-semibold tracking-[0.24em] text-oliva uppercase">{d.rotulo}</dt>
                  <dd className="m-0 mt-1.5 text-[15.5px] leading-snug text-tinteiro">{d.valor}</dd>
                </div>
              ))}
            </dl>
            <a href={livro.link} target="_blank" rel="noopener noreferrer" className="link-fio mt-[clamp(10px,2svh,22px)] inline-flex">
              {livro.botao} <IconeSeta />
            </a>
          </div>
        </div>
      </Encaixe>
    </section>
  );
}

import { useRef } from "react";
import { Link } from "react-router";
import { abordagem } from "../../data/clinic";
import { useRevelar } from "../../motion/useRevelar";
import Encaixe from "../Encaixe";
import Desenho from "../art/Desenho";
import { IconeSeta } from "../Icones";

export default function Abordagem() {
  const raiz = useRef<HTMLElement>(null);
  useRevelar(raiz);
  return (
    <section ref={raiz} id="abordagem" className="secao fit-section overflow-hidden bg-creme">
      <Encaixe>
        <div className="container-site">
          <div className="grid items-end gap-6 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <p className="chapeu m-0" data-reveal="">{abordagem.chapeu}</p>
              <h2 className="titulo mt-4 mb-0" data-titulo="">
                {abordagem.titulo[0]}
                <em>{abordagem.titulo[1]}</em>
              </h2>
            </div>
            <p className="m-0 text-suave" data-reveal="">{abordagem.texto}</p>
          </div>

          <p className="mt-[clamp(18px,3.4svh,40px)] mb-0 font-serif text-[26px] text-tinteiro italic" data-reveal="">{abordagem.chamadaGanhos}</p>
          <ol className="m-0 mt-5 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {abordagem.passos.map((p, i) => (
              <li key={p.nome} className="rounded-[28px] border border-linha bg-papel px-6 pt-[clamp(14px,2.2svh,24px)] pb-[clamp(14px,2.4svh,28px)] text-center" data-reveal={i * 0.12}>
                <Desenho nome={p.desenho} className="mx-auto h-[clamp(84px,14svh,128px)] w-full text-anil" />
                <h3 className="mt-4 mb-2 text-[25px]">{p.nome}</h3>
                <p className="m-0 text-[15.5px] text-suave">{p.texto}</p>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-5" data-reveal="">
            <p className="m-0 max-w-[36rem] text-[14px] text-suave">{abordagem.nota}</p>
            <Link to="/psicanalise" className="link-fio">
              Como é a psicanálise na prática <IconeSeta />
            </Link>
          </div>
        </div>
      </Encaixe>
    </section>
  );
}

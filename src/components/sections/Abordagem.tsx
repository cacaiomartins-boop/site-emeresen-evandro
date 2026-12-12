import { useRef } from "react";
import { Link } from "react-router";
import { abordagem, emergir } from "../../data/clinic";
import { useRevelar } from "../../motion/useRevelar";
import Encaixe from "../Encaixe";
import Desenho from "../art/Desenho";
import { IconeSeta } from "../Icones";

export default function Abordagem() {
  const raiz = useRef<HTMLElement>(null);
  const segunda = useRef<HTMLElement>(null);
  useRevelar(raiz);
  useRevelar(segunda);
  return (
    <>
      <section ref={raiz} id="abordagem" className="secao fit-section overflow-hidden bg-creme">
        <Encaixe>
          <div className="container-site grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="chapeu m-0" data-reveal="">{abordagem.chapeu}</p>
              <h2 className="titulo mt-4 mb-0" data-titulo="">
                {abordagem.titulo[0]}
                <em>{abordagem.titulo[1]}</em>
              </h2>
              <Desenho nome="diva" className="mt-[clamp(18px,4svh,48px)] h-[clamp(150px,28svh,260px)] w-full max-w-[420px] text-anil" />
            </div>
            <div>
              {abordagem.texto.map((p, i) => (
                <p key={i} className="mt-0 mb-5 text-[clamp(17px,1.35vw,19px)] leading-[1.75] text-suave" data-reveal={i * 0.1}>
                  {p}
                </p>
              ))}
              <Link to="/psicanalise" className="link-fio mt-2 inline-flex" data-reveal="">
                Como é a psicanálise na prática <IconeSeta />
              </Link>
            </div>
          </div>
        </Encaixe>
      </section>

      <section ref={segunda} id="emergir" className="secao fit-section overflow-hidden bg-papel">
        <Encaixe>
          <div className="container-site">
            <div className="grid items-end gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div>
                <p className="chapeu m-0" data-reveal="">{emergir.chapeu}</p>
                <h2 className="titulo mt-4 mb-0" data-titulo="">
                  {emergir.titulo[0]}
                  <em>{emergir.titulo[1]}</em>
                </h2>
              </div>
              <div data-reveal="">
                {emergir.texto.map((p, i) => (
                  <p key={i} className="mt-0 mb-3 text-suave last:mb-0">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <ol className="m-0 mt-[clamp(22px,4.4svh,52px)] grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
              {emergir.passos.map((p, i) => (
                <li key={p.nome} className="rounded-[28px] border border-linha bg-creme px-5 pt-[clamp(14px,2.2svh,24px)] pb-[clamp(14px,2.4svh,28px)] text-center" data-reveal={i * 0.12}>
                  <Desenho nome={p.desenho} className="mx-auto h-[clamp(84px,14svh,128px)] w-full text-anil" />
                  <h3 className="mt-4 mb-2 text-[23px] leading-[1.15] text-balance">{p.nome}</h3>
                  <p className="m-0 text-[15.5px] text-suave">{p.texto}</p>
                </li>
              ))}
            </ol>

            <p className="mx-auto mt-6 mb-0 max-w-[44rem] text-center text-[14px] text-suave" data-reveal="">{emergir.nota}</p>
          </div>
        </Encaixe>
      </section>
    </>
  );
}

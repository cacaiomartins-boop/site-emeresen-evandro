import { useRef } from "react";
import { clinic, sobre } from "../../data/clinic";
import { useRevelar } from "../../motion/useRevelar";
import Encaixe from "../Encaixe";
import Roseira from "../art/Roseira";
import Marca from "../art/Marca";

export default function Sobre() {
  const raiz = useRef<HTMLElement>(null);
  useRevelar(raiz);
  return (
    <section ref={raiz} id="sobre" className="secao fit-section overflow-hidden bg-creme">
      <Encaixe>
        <div className="container-site grid items-center gap-14 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <div>
            <p className="chapeu m-0" data-reveal="">{sobre.chapeu}</p>
            <h2 className="titulo mt-4 mb-[clamp(14px,2.4svh,28px)]" data-titulo="">
              {sobre.titulo[0]}
              <em>{sobre.titulo[1]}</em>
            </h2>
            {sobre.paragrafos.map((p, i) => (
              <p key={i} className="mt-0 mb-[clamp(8px,1.5svh,16px)] max-w-[44rem] text-suave" data-reveal={i * 0.08}>
                {p}
              </p>
            ))}
            <dl className="mt-[clamp(14px,2.6svh,32px)] mb-0 grid gap-x-10 sm:grid-cols-2">
              {sobre.dados.map((d, i) => (
                <div key={d.rotulo} className="border-t border-linha py-[clamp(8px,1.6svh,16px)]" data-reveal={i * 0.08}>
                  <dt className="text-[11px] font-semibold tracking-[0.24em] text-oliva uppercase">{d.rotulo}</dt>
                  <dd className="m-0 mt-1.5 text-[15.5px] leading-snug text-tinteiro">
                    {"href" in d && d.href ? (
                      <a href={d.href} target="_blank" rel="noopener noreferrer" className="link-fio">
                        {d.valor}
                      </a>
                    ) : (
                      d.valor
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-[390px]" data-reveal="0.15">
            <div className="arco relative overflow-hidden bg-tinteiro px-9 pt-[clamp(56px,10svh,96px)] pb-[clamp(20px,4svh,40px)] text-center text-creme">
              <Marca className="mx-auto h-16 w-16 text-bruma" />
              <ul className="m-0 mt-[clamp(14px,2.6svh,32px)] list-none p-0">
                {sobre.pilares.map((p, i) => (
                  <li key={p} className={`py-[clamp(8px,1.6svh,16px)] font-serif text-[25px] leading-[1.2] italic ${i ? "border-t border-white/15" : ""}`}>
                    {p}
                  </li>
                ))}
              </ul>
              <a
                href={clinic.doctoralia}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block text-[14px] font-semibold text-bruma underline underline-offset-4 hover:text-creme"
              >
                Ver meu perfil no Doctoralia
              </a>
            </div>
            <Roseira a={[110, 300]} c={[30, 200]} b={[130, 60]} folhas={6} rosas={2} botoes={1} tam={22} className="pointer-events-none absolute -right-14 -bottom-10 w-36 text-nevoa" />
          </div>
        </div>

      </Encaixe>
    </section>
  );
}

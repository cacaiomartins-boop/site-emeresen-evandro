import { useRef } from "react";
import { clinic, sobre } from "../../data/clinic";
import { useRevelar } from "../../motion/useRevelar";
import Encaixe from "../Encaixe";

export default function Sobre() {
  const raiz = useRef<HTMLElement>(null);
  useRevelar(raiz);
  return (
    <section ref={raiz} id="sobre" className="secao fit-section overflow-hidden bg-creme">
      <Encaixe>
        <div className="container-site grid items-center gap-14 lg:grid-cols-[1.45fr_0.55fr] lg:gap-14">
          <div>
            <p className="chapeu m-0" data-reveal="">{sobre.chapeu}</p>
            <h2 className="titulo mt-4 mb-[clamp(14px,2.4svh,28px)]" data-titulo="">
              {sobre.titulo[0]}
              <em>{sobre.titulo[1]}</em>
            </h2>
            {sobre.paragrafos.map((p, i) => (
              <p key={i} className="mt-0 mb-[clamp(8px,1.5svh,16px)] max-w-[50rem] text-suave" data-reveal={i * 0.08}>
                {p}
              </p>
            ))}
            <dl className="mt-[clamp(14px,2.6svh,32px)] mb-0 grid gap-x-10 sm:grid-cols-2 lg:gap-x-6 lg:grid-cols-3">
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
            <div className="janela relative overflow-hidden bg-gradient-to-b from-anil to-tinteiro px-6 pt-6 pb-[clamp(20px,3svh,32px)] text-center text-creme">
              <svg className="pointer-events-none absolute inset-0 h-full w-full text-white" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">
                <rect x="3" y="2.5" width="94" height="95" rx="5" strokeWidth="1.2" opacity="0.28" vectorEffect="non-scaling-stroke" />
                <path d="M50 2.5 V 97.5 M3 36 H 97" strokeWidth="1" opacity="0.13" vectorEffect="non-scaling-stroke" />
                <path d="M3 2.5 C 10 14 12 26 9 38 M97 2.5 C 90 14 88 26 91 38" strokeWidth="1" opacity="0.2" vectorEffect="non-scaling-stroke" />
              </svg>
              <img
                src="/img/emersen-sobre.webp"
                width={720}
                height={720}
                alt="Emersen sorrindo, segurando um biscoito em formato de coração"
                loading="lazy"
                className="relative mx-auto aspect-square w-full rounded-[18px] object-cover shadow-[0_18px_30px_-18px_rgba(0,0,0,.6)] ring-1 ring-white/30"
              />
              <ul className="m-0 mt-[clamp(10px,2svh,20px)] list-none p-0">
                {sobre.pilares.map((p, i) => (
                  <li key={p} className={`py-[clamp(6px,1.2svh,12px)] font-serif text-[23px] leading-[1.2] italic ${i ? "border-t border-white/15" : ""}`}>
                    {p}
                  </li>
                ))}
              </ul>
              <a
                href={clinic.doctoralia}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-[14px] font-semibold text-bruma underline underline-offset-4 hover:text-creme"
              >
                Ver meu perfil no Doctoralia
              </a>
            </div>
          </div>
        </div>

      </Encaixe>
    </section>
  );
}

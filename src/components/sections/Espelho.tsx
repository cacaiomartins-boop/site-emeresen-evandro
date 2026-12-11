import { useRef } from "react";
import { espelho } from "../../data/clinic";
import { gsap, useGSAP, comMovimento } from "../../motion/gsap";
import { useRevelar } from "../../motion/useRevelar";
import Pedras, { type PedrasApi } from "../art/Pedras";

/** "Talvez você se reconheça": as frases acendem e as pedras vão virando roseira. */
export default function Espelho() {
  const raiz = useRef<HTMLElement>(null);
  const fig = useRef<PedrasApi | null>(null);
  useRevelar(raiz);

  useGSAP(
    () => {
      if (!comMovimento()) return;
      const frases = gsap.utils.toArray<HTMLElement>(".e-frase", raiz.current);
      const pintar = (p: number) => {
        fig.current?.set(p);
        const ate = Math.floor(p * (frases.length + 0.4));
        frases.forEach((f, i) => f.classList.toggle("opacity-20", i > ate));
      };
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (min-height: 600px)", () => {
        pintar(0);
        gsap.to({}, {
          scrollTrigger: {
            trigger: raiz.current,
            start: "top top",
            end: "+=190%",
            pin: true,
            scrub: 0.4,
            anticipatePin: 1,
            onUpdate: (s) => pintar(Math.min(1, s.progress / 0.9)),
          },
        });
      });
      mm.add("(max-width: 1023px), (max-height: 599px)", () => {
        pintar(0);
        gsap.to({}, {
          scrollTrigger: {
            trigger: raiz.current,
            start: "top 65%",
            end: "bottom 85%",
            scrub: true,
            onUpdate: (s) => pintar(s.progress),
          },
        });
      });
    },
    { scope: raiz },
  );

  return (
    <section ref={raiz} id="sinais" className="relative flex min-h-[100svh] items-center overflow-hidden bg-papel pt-[80px] pb-6">
      <div className="container-site grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="chapeu m-0" data-reveal="">{espelho.chapeu}</p>
          <h2 className="titulo mt-4 mb-7 text-[clamp(2rem,min(4vw,6.6svh),3.4rem)]!" data-titulo="">
            {espelho.titulo[0]}
            <em>{espelho.titulo[1]}</em>
          </h2>
          <ul className="m-0 list-none p-0">
            {espelho.frases.map((f) => (
              <li
                key={f}
                className="e-frase border-t border-linha py-[clamp(8px,1.5svh,16px)] font-serif text-[clamp(1.2rem,min(2.1vw,3.4svh),1.75rem)] leading-snug text-tinteiro italic transition-opacity duration-500"
              >
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-5 mb-0 max-w-[34rem] text-[14px] text-suave">{espelho.nota}</p>
        </div>
        <div>
          <Pedras apiRef={fig} className="mx-auto block max-h-[min(58svh,520px)] w-full max-w-[560px] overflow-visible" />
          <p className="m-0 mt-2 text-center font-serif text-[18px] text-suave italic">cada palavra, uma pedra; juntas, um caminho</p>
        </div>
      </div>
    </section>
  );
}

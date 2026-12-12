import { useRef } from "react";
import { manifesto } from "../../data/clinic";
import { gsap, useGSAP, comMovimento } from "../../motion/gsap";
import { useRevelar } from "../../motion/useRevelar";
import Roseira from "../art/Roseira";

export default function Manifesto() {
  const raiz = useRef<HTMLElement>(null);
  useRevelar(raiz);

  useGSAP(
    () => {
      if (!comMovimento()) return;
      gsap.fromTo(
        gsap.utils.toArray(".m-palavra", raiz.current),
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          scrollTrigger: { trigger: raiz.current, start: "top 72%", end: "center 42%", scrub: 0.5 },
        },
      );
    },
    { scope: raiz },
  );

  return (
    <section ref={raiz} className="tom-escuro relative flex min-h-[88svh] items-center overflow-hidden bg-tinteiro py-24 text-creme" data-fundo="">
      <Roseira a={[60, 300]} c={[10, 190]} b={[120, 40]} folhas={7} rosas={2} botoes={2} tam={24} className="pointer-events-none absolute -bottom-6 -left-2 w-36 text-nevoa/60 md:w-56" />
      <Roseira a={[60, 300]} c={[10, 190]} b={[120, 40]} folhas={6} rosas={1} botoes={2} tam={24} className="pointer-events-none absolute -top-6 -right-2 w-36 rotate-180 text-nevoa/50 md:w-52" />
      <figure className="container-site relative mx-auto my-0 max-w-[62rem] text-center">
        <blockquote className="m-0 font-serif text-[clamp(1.9rem,min(4.4vw,7.6svh),3.7rem)] leading-[1.22]">
          {/* as aspas ficam coladas na primeira e na última palavra, para não sobrarem sozinhas na linha */}
          {manifesto.texto.split(" ").map((p, i, todas) => (
            <span key={i}>
              <span className="m-palavra">
                {i === 0 && "“"}
                {p}
                {i === todas.length - 1 && "”"}
              </span>{" "}
            </span>
          ))}
        </blockquote>
        <figcaption className="mt-9 text-[12px] font-semibold tracking-[0.34em] text-brisa uppercase" data-reveal="">
          {manifesto.autor}
          <cite className="mx-auto mt-3 block max-w-[34rem] text-[14px] font-normal tracking-normal text-nevoa normal-case italic">{manifesto.referencia}</cite>
        </figcaption>
      </figure>
    </section>
  );
}

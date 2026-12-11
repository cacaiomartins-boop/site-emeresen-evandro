import { useRef } from "react";
import { Link } from "react-router";
import { temas, outrosTemas, type DesenhoNome } from "../../data/clinic";
import { gsap, useGSAP, comMovimento } from "../../motion/gsap";
import { useRevelar } from "../../motion/useRevelar";
import Desenho from "../art/Desenho";
import { IconeSeta } from "../Icones";

const cartoes: { para: string; nome: string; chamada: string; desenho: DesenhoNome }[] = [
  ...temas.map((t) => ({ para: `/terapia/${t.slug}`, nome: t.nome, chamada: t.chamada, desenho: t.desenho })),
  {
    para: "/psicanalise",
    nome: "Como é a psicanálise",
    chamada: "Como eu trabalho, como são as sessões e o formato online ou presencial.",
    desenho: "diva",
  },
];

const cores = ["bg-creme", "bg-bruma", "bg-areia", "tom-escuro bg-tinteiro text-creme", "bg-creme"];

export default function Temas() {
  const raiz = useRef<HTMLElement>(null);
  const trilho = useRef<HTMLUListElement>(null);
  const contador = useRef<HTMLSpanElement>(null);
  useRevelar(raiz);

  useGSAP(
    () => {
      if (!comMovimento()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (min-height: 600px)", () => {
        const el = trilho.current!;
        const sobra = () => Math.max(0, el.scrollWidth - el.clientWidth);
        if (sobra() < 40) return;
        el.style.overflow = "visible";
        gsap.to(el.children, {
          x: () => -sobra(),
          ease: "none",
          scrollTrigger: {
            trigger: raiz.current,
            start: "top top",
            end: () => `+=${sobra() * 1.5}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (s) => {
              if (contador.current) contador.current.textContent = String(1 + Math.round(s.progress * (cartoes.length - 1))).padStart(2, "0");
            },
          },
        });
        return () => {
          el.style.overflow = "";
        };
      });
    },
    { scope: raiz },
  );

  return (
    <section ref={raiz} id="temas" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-papel pt-[88px] pb-6">
      <div className="container-site flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="chapeu m-0" data-reveal="">Temas que acompanho</p>
          <h2 className="titulo mt-3 mb-0 text-[clamp(2rem,min(4vw,6.6svh),3.4rem)]!" data-titulo="">
            O que costuma pesar <em>na vida de quem chega</em>
          </h2>
        </div>
        <p className="m-0 hidden font-serif text-[20px] text-suave italic xl:block" aria-hidden="true">
          <span ref={contador} className="text-[34px] text-tinteiro">01</span> / {String(cartoes.length).padStart(2, "0")}
        </p>
      </div>

      <div className="container-site mt-7">
        <ul ref={trilho} className="rolar-x m-0 list-none gap-5 p-0 py-1">
          {cartoes.map((c, i) => (
            <li key={c.para} className="w-[min(78vw,320px)] flex-none snap-start">
              <Link
                to={c.para}
                className={`janela group relative isolate flex h-[470px] flex-col items-center overflow-hidden border border-linha px-7 pt-14 pb-7 text-center transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_28px_40px_-30px_rgba(31,44,77,.5)] lg:h-[clamp(280px,calc(100svh-392px),450px)] ${cores[i % cores.length]}`}
              >
                <span className="pointer-events-none absolute inset-x-[13%] top-[14px] bottom-[50%] -z-10 opacity-[0.13]" aria-hidden="true">
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
                    <rect x="0" y="0" width="100" height="100" rx="6" vectorEffect="non-scaling-stroke" />
                    <path d="M50 0 V 100 M0 46 H 100" vectorEffect="non-scaling-stroke" />
                    <path d="M-6 100 H 106" vectorEffect="non-scaling-stroke" strokeWidth="3" />
                  </svg>
                </span>
                <Desenho nome={c.desenho} className={`h-[38%] w-full flex-none ${cores[i % cores.length].includes("bg-tinteiro") ? "text-bruma" : "text-anil"}`} />
                <h3 className="mt-5 mb-2 text-[27px] leading-[1.1]">{c.nome}</h3>
                <p className={`m-0 text-[14.5px] leading-snug ${cores[i % cores.length].includes("bg-tinteiro") ? "text-creme/85" : "text-suave"}`}>{c.chamada}</p>
                <span className="mt-auto flex items-center gap-2 pt-3 text-[14px] font-semibold transition-[gap] group-hover:gap-3.5">
                  Saiba mais <IconeSeta />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-site mt-6" data-reveal="">
        <p className="m-0 flex flex-wrap items-center gap-x-2 gap-y-2 text-[13px] text-suave">
          <span className="mr-2 font-serif text-[18px] text-tinteiro italic">Também acompanho:</span>
          {outrosTemas.map((t) => (
            <span key={t} className="rounded-full border border-linha px-3 py-1">
              {t}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "../motion/gsap";
import Pedras, { type PedrasApi } from "./art/Pedras";
import { clinic } from "../data/clinic";

/** Abertura (1x por visita): as pedras se desfazem, a roseira cresce e surge o nome. */
export default function Abertura() {
  const [viva, setViva] = useState(true);
  const raiz = useRef<HTMLDivElement>(null);
  const fig = useRef<PedrasApi | null>(null);
  const linha = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!document.documentElement.classList.contains("intro")) setViva(false);
  }, []);

  useGSAP(
    () => {
      const doc = document.documentElement;
      if (!doc.classList.contains("intro")) return;
      const q = gsap.utils.selector(raiz);
      const estado = { p: 0 };
      fig.current?.set(0);

      const terminar = () => {
        doc.classList.remove("intro");
        try {
          sessionStorage.setItem("intro_vista", "1");
        } catch {
          /* navegação privada */
        }
        setViva(false);
      };

      linha.current = gsap
        .timeline({ onComplete: terminar })
        .fromTo(q(".fig"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.05)
        .to(estado, { p: 1, duration: 2.5, ease: "breath", onUpdate: () => fig.current?.set(estado.p) }, 0.45)
        .fromTo(q(".nome"), { autoAlpha: 0, yPercent: 115 }, { autoAlpha: 1, yPercent: 0, duration: 1 }, 1.7)
        .fromTo(q(".sub"), { autoAlpha: 0, letterSpacing: "0.7em" }, { autoAlpha: 1, letterSpacing: "0.34em", duration: 1 }, 2)
        .fromTo(q(".barra"), { scaleX: 0 }, { scaleX: 1, duration: 3.1, ease: "power1.inOut" }, 0)
        .add(() => window.dispatchEvent(new Event("site:intro-fim")), 3.3)
        .to(raiz.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.95, ease: "power4.inOut" }, 3.25);
    },
    { scope: raiz },
  );

  if (!viva) return null;

  return (
    <div
      ref={raiz}
      className="abertura fixed inset-0 z-[100] cursor-pointer flex-col items-center justify-center bg-papel"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      onClick={() => linha.current?.timeScale(4)}
      aria-hidden="true"
    >
      <div className="fig">
        <Pedras apiRef={fig} inicial={0} className="block h-[min(44svh,400px)] w-auto max-w-[88vw]" />
      </div>
      <div className="-mt-2 overflow-hidden px-4 pb-2">
        <p className="nome m-0 text-center font-serif text-[clamp(36px,7vw,62px)] leading-[1.15] text-tinteiro italic">{clinic.nome}</p>
      </div>
      <p className="sub m-0 text-center text-[11.5px] font-semibold tracking-[0.34em] text-oliva uppercase">{clinic.titulo}</p>
      <span className="mt-7 block h-px w-40 overflow-hidden bg-linha">
        <span className="barra block h-full w-full origin-left bg-tinteiro" />
      </span>
    </div>
  );
}

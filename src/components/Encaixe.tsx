import { useEffect, useRef, type ReactNode } from "react";
import { ScrollTrigger } from "../motion/gsap";

/** No computador, encolhe de leve o conteúdo da seção para caber na tela. */
/** `fixo`: mede uma vez (e quando a janela muda), para não "pular" quando algo abre dentro. */
export default function Encaixe({ children, className = "", fixo = false }: { children: ReactNode; className?: string; fixo?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const grande = window.matchMedia("(min-width: 1024px) and (min-height: 640px)");
    let atual = 1;
    const medir = () => {
      const h = el.offsetHeight;
      const livre = window.innerHeight - 128;
      const s = grande.matches ? Math.max(0.72, Math.min(1, livre / h)) : 1;
      if (Math.abs(s - atual) < 0.004) return;
      atual = s;
      el.style.transform = s < 1 ? `scale(${s})` : "";
      el.style.marginBlock = s < 1 ? `${(-h * (1 - s)) / 2}px` : "";
      ScrollTrigger.refresh();
    };
    const ro = new ResizeObserver(medir);
    if (fixo) {
      medir();
      document.fonts?.ready.then(medir);
    } else ro.observe(el);
    window.addEventListener("resize", medir);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", medir);
    };
  }, [fixo]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

import { useRef, useState } from "react";
import { online } from "../../data/clinic";
import { useRevelar } from "../../motion/useRevelar";
import Encaixe from "../Encaixe";
import Cena from "../art/Cena";

export default function Online() {
  const raiz = useRef<HTMLElement>(null);
  const [modo, setModo] = useState<"online" | "consultorio">("online");
  useRevelar(raiz);
  return (
    <section ref={raiz} id="atendimento" className="secao fit-section overflow-hidden bg-papel">
      <Encaixe>
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <Cena key={modo} modo={modo} className="mx-auto block w-full max-w-[540px] max-h-[clamp(240px,46svh,400px)] text-tinteiro" />
            <div className="mt-4 flex justify-center gap-2" role="group" aria-label="Escolher a ilustração">
              {(
                [
                  ["online", "Online"],
                  ["consultorio", online.consultorio],
                ] as const
              ).map(([id, rotulo]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={modo === id}
                  onClick={() => setModo(id)}
                  className={`min-h-[40px] cursor-pointer rounded-full border px-5 text-[14px] font-medium transition-colors ${
                    modo === id ? "border-tinteiro bg-tinteiro text-creme" : "border-linha text-tinteiro hover:border-anil"
                  }`}
                >
                  {rotulo}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="chapeu m-0" data-reveal="">{online.chapeu}</p>
            <h2 className="titulo mt-4 mb-[clamp(12px,2.2svh,24px)]" data-titulo="">
              {online.titulo[0]}
              <em>{online.titulo[1]}</em>
            </h2>
            <p className="mt-0 mb-[clamp(12px,2.2svh,24px)] text-suave" data-reveal="">{online.texto}</p>
            <ul className="m-0 list-none p-0">
              {online.itens.map((i, n) => (
                <li key={i.nome} className="border-t border-linha py-[clamp(9px,1.6svh,16px)]" data-reveal={n * 0.1}>
                  <h3 className="m-0 text-[22px]">{i.nome}</h3>
                  <p className="m-0 mt-1 text-[15px] text-suave">{i.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Encaixe>
    </section>
  );
}

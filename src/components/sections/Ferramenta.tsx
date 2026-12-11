import { useMemo, useRef, useState } from "react";
import { ferramenta, mensagens } from "../../data/clinic";
import { useRevelar } from "../../motion/useRevelar";
import { linkWhats, evento } from "../../lib/wa";
import Encaixe from "../Encaixe";
import Desenho from "../art/Desenho";
import { IconeWhats } from "../Icones";

type Escolha = Record<string, string[]>;

export function montarMensagem(e: Escolha) {
  const temas = e.temas ?? [];
  const partes = ["Olá, Emersen."];
  if (temas.length) partes.push(`Gostaria de conversar sobre: ${temas.join(", ").toLowerCase()}.`);
  else partes.push(mensagens.motivo.replace("Olá, Emersen. ", ""));
  if (e.formato?.[0]) partes.push(e.formato[0] === "Ainda não sei" ? "Ainda não sei se prefiro online ou presencial." : `Prefiro atendimento ${e.formato[0].toLowerCase()}.`);
  if (e.periodo?.[0]) partes.push(`Melhor período: ${e.periodo[0].toLowerCase()}.`);
  return partes.join(" ");
}

/** "O que te trouxe até aqui?": monta a primeira mensagem de WhatsApp. Nada é salvo. */
export default function Ferramenta({ pagina = false }: { pagina?: boolean }) {
  const raiz = useRef<HTMLElement>(null);
  const [e, setE] = useState<Escolha>({});
  useRevelar(raiz);

  const alternar = (id: string, multi: boolean, o: string) =>
    setE((a) => {
      const atual = a[id] ?? [];
      const tem = atual.includes(o);
      return { ...a, [id]: multi ? (tem ? atual.filter((x) => x !== o) : [...atual, o]) : tem ? [] : [o] };
    });

  const mensagem = useMemo(() => montarMensagem(e), [e]);
  const marcou = Object.values(e).some((v) => v.length);

  return (
    <section ref={raiz} id="primeira-conversa" className={`${pagina ? "py-16" : "secao fit-section"} overflow-hidden bg-bruma`}>
      <Encaixe>
        <div className="container-site grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="chapeu m-0" data-reveal="">{ferramenta.chapeu}</p>
            <h2 className="titulo mt-4 mb-5" data-titulo="">
              {ferramenta.titulo[0]}
              <em>{ferramenta.titulo[1]}</em>
            </h2>
            <p className="mt-0 mb-5 max-w-[30rem] text-tinta/85" data-reveal="">{ferramenta.intro}</p>
            <Desenho nome="porta" className="hidden h-[clamp(90px,16svh,150px)] w-[clamp(96px,17svh,160px)] text-anil lg:block" />
          </div>

          <div className="rounded-[32px] bg-creme p-6 shadow-[0_30px_60px_-40px_rgba(31,44,77,.5)] sm:p-[clamp(18px,3svh,32px)]" data-reveal="0.1">
            {ferramenta.grupos.map((g) => (
              <fieldset key={g.id} className="m-0 mb-[clamp(10px,1.8svh,20px)] border-0 p-0">
                <legend className="mb-2.5 font-serif text-[21px] text-tinteiro italic">{g.pergunta}</legend>
                <div className="flex flex-wrap gap-2">
                  {g.opcoes.map((o) => {
                    const on = (e[g.id] ?? []).includes(o);
                    return (
                      <button
                        key={o}
                        type="button"
                        aria-pressed={on}
                        onClick={() => alternar(g.id, g.multi, o)}
                        className={`min-h-[42px] cursor-pointer rounded-full border px-4 text-[14px] font-medium transition-colors ${
                          on ? "border-tinteiro bg-tinteiro text-creme" : "border-linha text-tinteiro hover:border-anil"
                        }`}
                      >
                        {o}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
            <p className="m-0 mb-4 rounded-2xl bg-papel px-4 py-3 text-[14px] leading-snug text-suave" aria-live="polite">
              {marcou ? mensagem : ferramenta.vazio}
            </p>
            <a
              className="botao botao-cheio"
              href={linkWhats(mensagem)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => evento("whatsapp_click")}
            >
              <IconeWhats /> {ferramenta.botao}
            </a>
            <p className="m-0 mt-3 text-[12.5px] text-suave">{ferramenta.privacidade}</p>
          </div>
        </div>
      </Encaixe>
    </section>
  );
}

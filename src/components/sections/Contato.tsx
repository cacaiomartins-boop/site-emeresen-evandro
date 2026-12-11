import { useRef, useState, type FormEvent } from "react";
import { clinic, contato } from "../../data/clinic";
import { useRevelar } from "../../motion/useRevelar";
import { linkWhats, evento } from "../../lib/wa";
import Encaixe from "../Encaixe";
import Roseira from "../art/Roseira";
import Mapa from "./Mapa";
import { IconeWhats, IconeInsta } from "../Icones";

function Escolhas({ legenda, opcoes, valor, mudar }: { legenda: string; opcoes: string[]; valor: string; mudar: (v: string) => void }) {
  return (
    <fieldset className="m-0 border-0 p-0">
      <legend className="mb-2 text-[13px] font-semibold text-tinteiro">{legenda}</legend>
      <div className="flex flex-wrap gap-2">
        {opcoes.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={valor === o}
            onClick={() => mudar(valor === o ? "" : o)}
            className={`min-h-[42px] cursor-pointer rounded-full border px-4 text-[14px] font-medium transition-colors ${
              valor === o ? "border-tinteiro bg-tinteiro text-creme" : "border-linha text-tinteiro hover:border-anil"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function Contato() {
  const raiz = useRef<HTMLElement>(null);
  const [nome, setNome] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [lugar, setLugar] = useState("");
  useRevelar(raiz);

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // campo-armadilha: só robôs preenchem
    if (new FormData(e.currentTarget).get("empresa")) return;
    const partes = ["Olá, Emersen."];
    if (nome.trim()) partes.push(`Meu nome é ${nome.trim()}.`);
    partes.push("Gostaria de entender como funciona a primeira conversa.");
    if (periodo) partes.push(`Prefiro o período da ${periodo.toLowerCase()}.`);
    if (lugar) partes.push(`Atendimento: ${lugar.toLowerCase()}.`);
    evento("whatsapp_click");
    window.open(linkWhats(partes.join(" ")), "_blank", "noopener,noreferrer");
  };

  return (
    <section ref={raiz} id="contato" className="secao fit-section overflow-hidden bg-creme">
      <Encaixe>
        <div className="container-site">
          <div className="tom-escuro relative grid gap-8 overflow-hidden rounded-[36px] bg-tinteiro p-6 text-creme sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-[clamp(28px,4svh,48px)] lg:p-[clamp(22px,4.4svh,48px)]" data-fundo="">
            <Roseira a={[60, 300]} c={[10, 190]} b={[120, 40]} folhas={6} rosas={1} botoes={2} tam={22} desenhar={false} className="pointer-events-none absolute -right-6 -bottom-10 hidden w-32 text-nevoa/30 lg:block" />
            <div className="relative flex flex-col">
              <p className="chapeu m-0" data-reveal="">{contato.chapeu}</p>
              <h2 className="titulo mt-3 mb-[clamp(8px,1.6svh,16px)]" data-titulo="">
                {contato.titulo[0]}
                <em>{contato.titulo[1]}</em>
              </h2>
              <p className="m-0 max-w-[36rem] text-[15.5px] text-creme/85" data-reveal="">{contato.texto}</p>

              <form onSubmit={enviar} className="relative mt-[clamp(12px,2.2svh,24px)] flex flex-col gap-[clamp(10px,1.7svh,16px)] rounded-[26px] bg-creme p-5 text-tinta sm:p-[clamp(16px,2.4svh,24px)]" data-reveal="0.1">
                <label className="block">
                  <span className="mb-2 block text-[13px] font-semibold text-tinteiro">Como posso chamar você? (opcional)</span>
                  <input
                    type="text"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    maxLength={60}
                    autoComplete="given-name"
                    placeholder="Seu primeiro nome"
                    className="h-11 w-full rounded-full border border-linha bg-papel px-5 text-[16px] text-tinteiro placeholder:text-suave/70 focus:border-tinteiro"
                  />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Escolhas legenda="Melhor período" opcoes={contato.periodos} valor={periodo} mudar={setPeriodo} />
                  <Escolhas legenda="Como prefere" opcoes={contato.lugares} valor={lugar} mudar={setLugar} />
                </div>
                <input type="text" name="empresa" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0" />
                <button type="submit" className="botao botao-cheio">
                  <IconeWhats /> Abrir mensagem no WhatsApp
                </button>
                <p className="m-0 text-[12.5px] leading-relaxed text-suave">Nada é salvo pelo site. Não escreva informações sensíveis aqui: o resto a gente conversa com calma.</p>
              </form>

              <ul className="m-0 mt-[clamp(10px,1.8svh,20px)] flex list-none flex-wrap gap-x-7 gap-y-2 p-0 text-[15px]" data-reveal="">
                <li>
                  <a className="inline-flex items-center gap-2.5 hover:underline" href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noopener noreferrer">
                    <IconeWhats /> {clinic.telefone}
                  </a>
                </li>
                <li>
                  <a className="inline-flex items-center gap-2.5 hover:underline" href={clinic.instagram} target="_blank" rel="noopener noreferrer">
                    <IconeInsta /> {clinic.instagramArroba}
                  </a>
                </li>
              </ul>
            </div>

            <div className="relative" data-reveal="0.15">
              <Mapa />
            </div>
          </div>
        </div>
      </Encaixe>
    </section>
  );
}

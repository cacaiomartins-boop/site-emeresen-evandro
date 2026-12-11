import { Link } from "react-router";
import { clinic, enderecos, menu } from "../data/clinic";
import { useAncora } from "./Cabecalho";
import Roseira from "./art/Roseira";

export default function Rodape() {
  const ancora = useAncora();
  const titulo = "mb-4 text-[11px] font-semibold tracking-[0.28em] text-brisa uppercase";
  const link = "text-creme/80 transition-colors hover:text-creme";
  return (
    <footer className="tom-escuro relative overflow-hidden bg-noite pt-20 text-[15px] text-creme/80" data-fundo="">
      <div className="container-site grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr]">
        <div>
          <p className="m-0 font-serif text-3xl text-creme">{clinic.nome}</p>
          <p className="mt-2 mb-0">
            {clinic.titulo} · {clinic.crp}
            <br />
            Atendimento online e presencial no Rio de Janeiro.
          </p>
          <ul className="m-0 mt-4 list-none space-y-1 p-0 text-[14px]">
            {enderecos.map((e) => (
              <li key={e.id}>
                {e.linha}, {e.bairro}
              </li>
            ))}
          </ul>
          <p className="mt-3 mb-0 text-[14px]">
            <a className="underline underline-offset-4 hover:text-creme" href={clinic.verificarCrp} target="_blank" rel="noopener noreferrer">
              Conferir o registro no Conselho Federal
            </a>
          </p>
        </div>
        <nav aria-label="Rodapé">
          <p className={titulo}>Navegar</p>
          <ul className="m-0 list-none space-y-2 p-0">
            {menu.map((m) => (
              <li key={m.para}>
                <Link className={link} to={m.para} onClick={ancora(m.para)}>
                  {m.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className={titulo}>Contato</p>
          <ul className="m-0 list-none space-y-2 p-0">
            <li>
              <a className={link} href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noopener noreferrer">
                WhatsApp {clinic.telefone}
              </a>
            </li>
            <li>
              <a className={link} href={clinic.googleMaps} target="_blank" rel="noopener noreferrer">
                Perfil no Google Maps
              </a>
            </li>
            <li>
              <a className={link} href={clinic.instagram} target="_blank" rel="noopener noreferrer">
                Instagram {clinic.instagramArroba}
              </a>
            </li>
            <li>
              <a className={link} href={clinic.lattes} target="_blank" rel="noopener noreferrer">
                Currículo Lattes
              </a>
            </li>
            <li>
              <a className={link} href={clinic.doctoralia} target="_blank" rel="noopener noreferrer">
                Perfil no Doctoralia
              </a>
            </li>
          </ul>
        </div>
        <div className="rounded-3xl border border-white/15 p-6">
          <p className={titulo}>Precisa de ajuda agora?</p>
          <p className="m-0">
            Este site não é um serviço de emergência. Em sofrimento intenso ou risco, ligue{" "}
            <a className="font-semibold text-creme underline underline-offset-4" href="tel:188">
              188 (CVV, 24h)
            </a>{" "}
            ou{" "}
            <a className="font-semibold text-creme underline underline-offset-4" href="tel:192">
              192 (SAMU)
            </a>
            .
          </p>
        </div>
      </div>

      <div className="relative mt-16">
        <Roseira a={[110, 300]} c={[30, 190]} b={[120, 50]} folhas={6} rosas={2} botoes={1} tam={22} desenhar={false} className="pointer-events-none absolute -bottom-10 -left-4 hidden w-36 text-nevoa/50 md:block md:w-52" />
        <Roseira a={[90, 300]} c={[170, 200]} b={[70, 60]} folhas={5} rosas={1} botoes={2} tam={20} desenhar={false} className="pointer-events-none absolute -right-2 -bottom-10 hidden w-36 -scale-x-100 text-nevoa/40 md:block md:w-44" />
        <p
          aria-hidden="true"
          className="m-0 text-center font-serif text-[clamp(52px,14.5vw,230px)] leading-[0.95] whitespace-nowrap text-creme/[0.09] italic select-none"
        >
          Emersen Evandro
        </p>
      </div>

      <div className="border-t border-white/10">
        {/* o espaço extra embaixo e à direita evita que o botão do WhatsApp cubra os links */}
        <div className="container-site flex flex-col gap-3 pt-6 pb-24 text-[13px] md:flex-row md:items-center md:justify-between md:pb-6 md:[padding-right:96px] 2xl:[padding-right:0px]">
          <p className="m-0">Conteúdo educativo: não substitui avaliação individual nem constitui diagnóstico.</p>
          <p className="m-0 flex gap-5">
            <Link className={link} to="/privacidade">
              Privacidade e LGPD
            </Link>
            <Link className={link} to="/psicanalise">
              Psicanálise
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

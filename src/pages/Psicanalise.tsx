import PaginaBase, { Convite } from "../components/PaginaBase";
import { paginaAbordagem, mensagens } from "../data/clinic";

export default function Psicanalise() {
  return (
    <PaginaBase
      chapeu="Psicanálise"
      titulo={paginaAbordagem.titulo}
      intro={paginaAbordagem.intro}
      desenho="diva"
      voltar={{ para: "/#abordagem", rotulo: "Início" }}
    >
      <div className="bg-creme py-16 lg:py-20">
        <div className="container-site max-w-[52rem]!">
          <div className="prosa">
            {paginaAbordagem.blocos.map((b, i) => (
              <div key={b.titulo}>
                <h2 className={i === 0 ? "mt-0!" : ""}>{b.titulo}</h2>
                <p>{b.texto}</p>
              </div>
            ))}
          </div>
          <Convite mensagem={mensagens.geral} nomeEvento="whatsapp_psicanalise" />
        </div>
      </div>
    </PaginaBase>
  );
}

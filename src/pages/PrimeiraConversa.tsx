import PaginaBase from "../components/PaginaBase";
import Ferramenta from "../components/sections/Ferramenta";
import { ferramenta } from "../data/clinic";

export default function PrimeiraConversa() {
  return (
    <PaginaBase
      chapeu={ferramenta.chapeu}
      titulo="Monte a sua primeira mensagem"
      intro={ferramenta.intro}
      desenho="porta"
      voltar={{ para: "/", rotulo: "Início" }}
    >
      <Ferramenta pagina />
    </PaginaBase>
  );
}

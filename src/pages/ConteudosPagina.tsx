import { clinic, conteudos } from "../data/clinic";
import { artigos } from "../lib/artigos";
import PaginaBase from "../components/PaginaBase";
import CartaoArtigo from "../components/CartaoArtigo";
import Desenho from "../components/art/Desenho";
import { IconeInsta } from "../components/Icones";

export default function ConteudosPagina() {
  return (
    <PaginaBase
      chapeu="Conteúdos"
      titulo="Artigos"
      intro={conteudos.texto}
      desenho="livro"
    >
      <section className="bg-creme py-16 lg:py-20" aria-labelledby="t-artigos">
        <div className="container-site">
          <h2 id="t-artigos" className="mt-0 mb-8 text-[2.2rem]">Artigos</h2>
          <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {artigos.map((a) => (
              <li key={a.slug}>
                <CartaoArtigo artigo={a} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-papel py-14" aria-label="Instagram">
        <div className="container-site">
          <div className="cartao grid items-center gap-6 p-8 text-center sm:grid-cols-[auto_1fr_auto] sm:text-left">
            <Desenho nome="lanterna" animar={false} className="mx-auto h-24 w-32 text-anil" />
            <p className="m-0 max-w-[34rem] text-suave">Mais reflexões e novidades no Instagram.</p>
            <a className="botao botao-linha" href={clinic.instagram} target="_blank" rel="noopener noreferrer">
              <IconeInsta /> {clinic.instagramArroba}
            </a>
          </div>
        </div>
      </section>
    </PaginaBase>
  );
}

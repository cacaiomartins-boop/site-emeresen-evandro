import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import RolagemSuave from "./motion/RolagemSuave";
import Abertura from "./components/Abertura";
import Cabecalho from "./components/Cabecalho";
import Rodape from "./components/Rodape";
import Flutuante from "./components/Flutuante";
import { seoDe } from "./lib/seo";
import Home from "./pages/Home";
import Tema from "./pages/Tema";
import Psicanalise from "./pages/Psicanalise";
import ConteudosPagina from "./pages/ConteudosPagina";
import ArtigoPagina from "./pages/ArtigoPagina";
import PrimeiraConversa from "./pages/PrimeiraConversa";
import Privacidade from "./pages/Privacidade";
import NaoEncontrada from "./pages/NaoEncontrada";

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    const s = seoDe(pathname);
    document.title = s.titulo;
    document.querySelector('meta[name="description"]')?.setAttribute("content", s.descricao);
  }, [pathname]);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:rounded-full focus:bg-tinteiro focus:px-5 focus:py-3 focus:text-creme"
      >
        Pular para o conteúdo
      </a>
      <RolagemSuave />
      <Abertura />
      <Cabecalho />
      <main id="conteudo">
        <Routes key={pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/terapia/:slug" element={<Tema />} />
          <Route path="/psicanalise" element={<Psicanalise />} />
          <Route path="/conteudos" element={<ConteudosPagina />} />
          <Route path="/conteudos/:slug" element={<ArtigoPagina />} />
          <Route path="/primeira-conversa" element={<PrimeiraConversa />} />
          <Route path="/privacidade" element={<Privacidade />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Rodape />
      <Flutuante />
    </>
  );
}

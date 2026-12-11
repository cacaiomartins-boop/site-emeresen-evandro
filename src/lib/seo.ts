import { clinic, enderecos, temas, faq, paginaAbordagem } from "../data/clinic";
import { artigos } from "./artigos";

export type Seo = { titulo: string; descricao: string; dados: object[]; indexar: boolean };

export const rotas = [
  "/",
  "/psicanalise",
  ...temas.map((t) => `/terapia/${t.slug}`),
  "/primeira-conversa",
  "/conteudos",
  ...artigos.map((a) => `/conteudos/${a.slug}`),
  "/privacidade",
];

const endereco = (caminho: string) => `${clinic.siteUrl}${caminho}`;

const pessoa = {
  "@type": "Person",
  "@id": endereco("/#emersen"),
  name: clinic.nome,
  jobTitle: "Psicólogo e Psicanalista",
  identifier: clinic.crp,
  knowsLanguage: "pt-BR",
  alumniOf: [{ "@type": "CollegeOrUniversity", name: "Universidade Veiga de Almeida" }],
  sameAs: [clinic.instagram, clinic.doctoralia, clinic.lattes, clinic.googleMaps].filter(Boolean),
};

// o endereço da Barra (casa dele) só entra aqui depois de ele confirmar que pode ser público
const recreio = enderecos[0];
const servico = {
  "@type": "ProfessionalService",
  "@id": endereco("/#servico"),
  name: `Psicólogo e Psicanalista ${clinic.nome}`,
  description: "Psicanálise clínica, presencial no Rio de Janeiro e online.",
  telephone: `+${clinic.whatsapp}`,
  areaServed: ["Rio de Janeiro", "Atendimento online"],
  address: {
    "@type": "PostalAddress",
    streetAddress: recreio.linha,
    addressLocality: "Rio de Janeiro",
    addressRegion: "RJ",
    addressCountry: "BR",
  },
  founder: { "@id": endereco("/#emersen") },
  ...(clinic.siteUrl ? { url: endereco("/"), image: endereco(clinic.foto) } : {}),
};

const grafo = (itens: object[]) => ({ "@context": "https://schema.org", "@graph": itens });

const trilha = (passos: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Início", "/"] as [string, string], ...passos].map(([name, caminho], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: endereco(caminho),
  })),
});

// o Google só aceita a trilha com endereços completos: entra quando houver domínio
const comTrilha = (passos: [string, string][]) => (clinic.siteUrl ? [grafo([trilha(passos)])] : []);

const pagina = (titulo: string, descricao: string, dados: object[] = []): Seo => ({ titulo, descricao, dados, indexar: true });

export function seoDe(caminho: string): Seo {
  const rota = caminho.length > 1 ? caminho.replace(/\/+$/, "") : caminho;

  if (rota === "/") {
    return pagina(
      "Psicólogo e Psicanalista no Rio de Janeiro e Online | Emersen Evandro",
      "Psicanálise clínica com o psicólogo Emersen Evandro de Oliveira (CRP 05/75917): presencial no Rio de Janeiro (Recreio e Barra da Tijuca) e online.",
      [
        grafo([pessoa, servico]),
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({ "@type": "Question", name: f.p, acceptedAnswer: { "@type": "Answer", text: f.r } })),
        },
      ],
    );
  }
  if (rota === "/psicanalise") {
    return pagina(`${paginaAbordagem.titulo} | Emersen Evandro`, paginaAbordagem.descricao, [grafo([pessoa, servico]), ...comTrilha([["Psicanálise", rota]])]);
  }
  const tema = temas.find((t) => rota === `/terapia/${t.slug}`);
  if (tema) {
    return pagina(`${tema.nome}: psicanálise | Emersen Evandro`, tema.descricao, [grafo([pessoa, servico]), ...comTrilha([[tema.nome, rota]])]);
  }
  if (rota === "/primeira-conversa") {
    return pagina(
      "Primeira conversa: o que te trouxe até aqui? | Emersen Evandro",
      "Marque o que tem pesado e monte a sua primeira mensagem para o psicanalista Emersen Evandro. Nada é salvo pelo site.",
      comTrilha([["Primeira conversa", rota]]),
    );
  }
  if (rota === "/conteudos") {
    return pagina(
      "Artigos sobre psicanálise e relações | Emersen Evandro",
      "Textos curtos sobre psicanálise, relações, ansiedade e o dia a dia da clínica, para pensar com calma.",
      comTrilha([["Conteúdos", rota]]),
    );
  }
  const artigo = artigos.find((a) => rota === `/conteudos/${a.slug}`);
  if (artigo) {
    return pagina(`${artigo.titulo} | Emersen Evandro`, artigo.descricao, [
      grafo([
        pessoa,
        {
          "@type": "Article",
          headline: artigo.titulo,
          description: artigo.descricao,
          inLanguage: "pt-BR",
          author: { "@id": endereco("/#emersen") },
        },
      ]),
      ...comTrilha([
        ["Conteúdos", "/conteudos"],
        [artigo.titulo, rota],
      ]),
    ]);
  }
  if (rota === "/privacidade") {
    return pagina("Política de privacidade | Emersen Evandro", "Como este site trata os seus dados: sem cadastro e sem guardar o que você marca na primeira conversa.");
  }
  return { titulo: "Página não encontrada | Emersen Evandro", descricao: "Essa página não existe.", dados: [], indexar: false };
}

const escapar = (t: string) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Trecho do <head> gravado em cada página pronta. */
export function headDe(caminho: string): string {
  const s = seoDe(caminho);
  const url = clinic.siteUrl && s.indexar ? endereco(caminho) : "";
  const imagem = endereco("/img/og.jpg");
  return [
    `<title>${escapar(s.titulo)}</title>`,
    `<meta name="description" content="${escapar(s.descricao)}" />`,
    s.indexar ? "" : '<meta name="robots" content="noindex" />',
    url ? `<link rel="canonical" href="${url}" />` : "",
    url ? `<meta property="og:url" content="${url}" />` : "",
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="pt_BR" />',
    `<meta property="og:site_name" content="Psicóloga ${clinic.nome}" />`,
    `<meta property="og:title" content="${escapar(s.titulo)}" />`,
    `<meta property="og:description" content="${escapar(s.descricao)}" />`,
    `<meta property="og:image" content="${imagem}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapar(s.titulo)}" />`,
    `<meta name="twitter:description" content="${escapar(s.descricao)}" />`,
    `<meta name="twitter:image" content="${imagem}" />`,
    ...s.dados.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`),
  ]
    .filter(Boolean)
    .join("\n    ");
}

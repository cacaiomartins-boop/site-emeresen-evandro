// TODOS os textos, links e contatos do site ficam aqui.
// Artigos ficam em src/content/artigos (um arquivo por artigo).

export const clinic = {
  nome: "Emersen Evandro de Oliveira",
  nomeCurto: "Emersen",
  titulo: "Psicólogo e Psicanalista",
  crp: "CRP 05/75917",
  whatsapp: "5521998012871",
  telefone: "(21) 99801-2871",
  email: "", // não informado
  instagram: "https://instagram.com/emersen.oliveira",
  instagramArroba: "@emersen.oliveira",
  lattes: "http://lattes.cnpq.br/8463282505027039",
  doctoralia: "https://www.doctoralia.com.br/perfil/emersen-evandro-de-oliveira",
  googleMaps: "https://g.co/kgs/bs353A",
  verificarCrp: "https://cadastro.cfp.org.br/",
  siteUrl: "", // domínio final, ex.: "https://www.emersenevandro.com.br" (liga canonical e sitemap)
  foto: "/img/emersen.webp",
  fotoLargura: 639,
  fotoAltura: 962,
};

// Presencial. O endereço da Barra é a casa dele: confirmar se pode ficar público.
export const enderecos = [
  {
    id: "recreio",
    nome: "Recreio",
    linha: "Av. Genaro de Carvalho, 151, sala 206",
    bairro: "Recreio dos Bandeirantes, Rio de Janeiro (RJ)",
    consulta: "Av. Genaro de Carvalho, 151, Recreio dos Bandeirantes, Rio de Janeiro, RJ",
  },
  {
    id: "barra",
    nome: "Barra da Tijuca",
    linha: "Av. Marechal Henrique Lott, 50",
    bairro: "Barra da Tijuca, Rio de Janeiro (RJ)",
    consulta: "Av. Marechal Henrique Lott, 50, Barra da Tijuca, Rio de Janeiro, RJ",
  },
];

export const mensagens = {
  geral: "Olá, Emersen. Gostaria de conversar sobre psicanálise e saber como funciona o atendimento.",
  primeira: "Olá, Emersen. Gostaria de entender como funciona a primeira sessão.",
  motivo: "Olá, Emersen. Gostaria de conversar sobre o que me trouxe até aqui.",
  artigo: "Olá, Emersen. Li um conteúdo no seu site e gostaria de conversar sobre análise.",
};

export const menu = [
  { rotulo: "Sobre", para: "/#sobre" },
  { rotulo: "Temas", para: "/#temas" },
  { rotulo: "Psicanálise", para: "/#abordagem" },
  { rotulo: "Atendimento", para: "/#atendimento" },
  { rotulo: "Conteúdos", para: "/conteudos" },
  { rotulo: "Dúvidas", para: "/#duvidas" },
];

export const hero = {
  chapeu: "Psicólogo e psicanalista · Rio de Janeiro e online",
  titulo1: "Dar lugar à palavra.",
  titulo2: "Escutar o que insiste.",
  texto:
    "Há coisas que sentimos, mas ainda não conseguimos dizer. Psicanálise clínica, presencial no Rio de Janeiro e por vídeo, com escuta atenta e no tempo de cada pessoa.",
  botaoFerramenta: "Montar minha primeira mensagem",
  botaoWhats: "Conversar pelo WhatsApp",
  selo: "PSICANÁLISE • RIO DE JANEIRO E ONLINE •",
  cartoes: [
    { titulo: "Online", texto: "por vídeo, de onde você estiver" },
    { titulo: "Presencial", texto: "no Recreio e na Barra da Tijuca" },
    { titulo: "+ 6 anos", texto: "de clínica psicanalítica" },
  ],
};

export const sobre = {
  chapeu: "Quem vai te escutar",
  titulo: ["Prazer, eu sou o ", "Emersen."],
  paragrafos: [
    "Sou psicólogo e psicanalista. Minha prática clínica é orientada pela psicanálise, especialmente pela compreensão de que nem sempre sabemos as razões que nos levam a repetir determinadas escolhas, estabelecer certos vínculos ou experimentar conflitos que parecem não ter explicação.",
    "Acredito na importância da palavra e da escuta como caminhos para que cada pessoa possa reconhecer aspectos de sua própria história, compreender aquilo que se repete e construir outras possibilidades para sua relação consigo mesma e com o mundo.",
    "Não trabalho com respostas prontas ou fórmulas de felicidade. Cada sujeito tem uma história, um modo de sofrer e uma maneira singular de se posicionar diante da vida.",
  ],
  dados: [
    { rotulo: "Registro", valor: "CRP 05/75917", href: "https://cadastro.cfp.org.br/" },
    { rotulo: "Formação", valor: "Graduação em Psicologia (UVA) e especialização em Teoria Psicanalítica e Clínica (UVA)" },
    { rotulo: "Também formado em", valor: "Teologia, com especialização (FABAT), e Direito (UNESA)" },
    { rotulo: "Experiência", valor: "Mais de 6 anos de clínica, online e presencial" },
    { rotulo: "Currículo", valor: "Currículo Lattes", href: "http://lattes.cnpq.br/8463282505027039" },
  ],
  pilares: ["Escutar o que se diz.", "Elaborar no seu tempo.", "Escolher com mais autonomia."],
};

export const livro = {
  chapeu: "Pesquisa e publicação",
  titulo: ["A Clínica ", "das Neuroses"],
  subtitulo: "um caso de neurose obsessiva",
  texto: [
    "Além da clínica, estudo e escrevo sobre psicanálise. Este livro é parte desse percurso.",
    "Uma pesquisa bibliográfica, em especial nas obras de Freud, sobre os fatores que apontam para a neurose e sobre como a psicanálise compreende esses fenômenos hoje.",
    "O livro olha para o sujeito contemporâneo, marcado pela pressa, pelo imediatismo e pelo individualismo, e para a importância do tratamento na clínica psicanalítica das neuroses.",
  ],
  dados: [
    { rotulo: "Autor", valor: "Emersen E. Oliveira" },
    { rotulo: "Editora", valor: "Dialética, São Paulo" },
    { rotulo: "Ano", valor: "2024 · 72 páginas" },
    { rotulo: "ISBN", valor: "978-65-270-2887-1" },
  ],
  link: "https://loja.editoradialetica.com/humanidades/a-clinica-das-neuroses-um-caso-de-neurose-obsessiva",
  botao: "Ver na loja da editora",
  capa: "/img/livro.webp",
  capaLargura: 540,
  capaAltura: 800,
  capaAlt: "Capa do livro A Clínica das Neuroses: um caso de neurose obsessiva, de Emersen E. Oliveira",
};

export const ferramenta = {
  chapeu: "Primeira conversa",
  titulo: ["O que te trouxe ", "até aqui?"],
  intro:
    "Marque o que fizer sentido. Não é teste nem diagnóstico: é só um jeito de montar a sua primeira mensagem, que abre pronta no WhatsApp.",
  privacidade: "O que você marca não é salvo nem enviado pelo site. Só vai para o WhatsApp se você apertar o botão.",
  grupos: [
    {
      id: "temas",
      pergunta: "O que tem pesado?",
      multi: true,
      opcoes: ["Relacionamentos e amor", "Família", "Trabalho e carreira", "Ansiedade e mente acelerada", "Desânimo ou humor", "Perda ou luto", "Ainda não sei dizer"],
    },
    { id: "formato", pergunta: "Como prefere ser atendido?", multi: false, opcoes: ["Online", "Presencial no Rio", "Ainda não sei"] },
    { id: "periodo", pergunta: "Melhor período?", multi: false, opcoes: ["Manhã", "Tarde", "Noite"] },
  ],
  botao: "Enviar pelo WhatsApp",
  vazio: "Marque o que quiser. Se preferir, escreva direto pelo WhatsApp.",
};

export const espelho = {
  chapeu: "Reconhecendo sinais",
  titulo: ["Talvez você se reconheça ", "em algo disso."],
  frases: [
    "“Repito os mesmos conflitos, só mudam as pessoas.”",
    "“Mudei de fase na carreira e já não sei quem sou agora.”",
    "“A cabeça não desliga, estou sempre em alerta.”",
    "“Perdi alguém e a vida seguiu sem mim.”",
    "“Amo, mas não consigo ficar em paz nessa relação.”",
    "“Há coisas que nunca disse em voz alta.”",
  ],
  nota: "Reconhecer-se nessas frases não é um diagnóstico. Só uma conversa individual com um profissional pode compreender o seu caso.",
};

export const manifesto = {
  texto: "Onde era Isso, há de ser Eu.",
  autor: "Sigmund Freud",
  referencia: "Novas conferências introdutórias à psicanálise (1933), Conferência XXXI",
};

export type DesenhoNome = "rosa" | "pedras" | "diva" | "porta" | "chave" | "ponte" | "lanterna" | "livro" | "espelho" | "passos" | "janela" | "relogio";

export const temas: {
  slug: string;
  nome: string;
  chamada: string;
  desenho: DesenhoNome;
  titulo: string;
  descricao: string;
  intro: string;
  pontos: string[];
  ajuda: string;
}[] = [
  {
    slug: "relacionamentos-e-amor",
    nome: "Relacionamentos e amor",
    chamada: "Casal, família e os padrões que se repetem nas relações.",
    desenho: "ponte",
    titulo: "Relacionamentos e amor: quando a história se repete",
    descricao: "Dificuldades no casal, na família e nos vínculos: como a psicanálise com o psicólogo Emersen Evandro, no Rio de Janeiro e online, escuta o que se repete.",
    intro:
      "Quase tudo o que nos faz sofrer passa por alguém: o parceiro, a mãe, um filho, um amigo. Quando os mesmos conflitos voltam, mesmo com pessoas diferentes, vale escutar a repetição: ela costuma dizer algo sobre a nossa própria história e sobre o que buscamos no outro.",
    pontos: [
      "Brigas e afastamentos que se repetem em relações diferentes.",
      "Dificuldade de dizer não, pedir ou se colocar.",
      "Ciúme, dependência ou medo de ser abandonado.",
      "Conflitos na família que pesam, mesmo à distância.",
    ],
    ajuda:
      "Na análise, você fala livremente e a repetição vai ganhando contornos: de onde vem e o que ela diz de você. Não há conselho pronto sobre ficar ou terminar; o trabalho é reconhecer o que move as suas escolhas, para decidir com mais autonomia.",
  },
  {
    slug: "trabalho-e-carreira",
    nome: "Trabalho e carreira",
    chamada: "Transições, cobranças e a pergunta “e agora?” depois de uma fase.",
    desenho: "passos",
    titulo: "Trabalho e carreira: transições e o que vem depois",
    descricao: "Mudança de carreira, aposentadoria, cobrança e desgaste no trabalho: como a análise com o psicólogo Emersen Evandro pode ajudar a elaborar essas transições.",
    intro:
      "O trabalho costuma dizer quem somos para os outros e para nós mesmos. Por isso as mudanças, como trocar de área, perder um cargo ou se aposentar, abalam mais do que uma rotina: mexem com quem somos e com o lugar que ocupamos.",
    pontos: [
      "Dúvida sobre mudar de carreira ou recomeçar em outra área.",
      "Vazio ou perda de sentido na aposentadoria.",
      "Cobrança excessiva e dificuldade de descansar.",
      "Cansaço constante e desânimo com o trabalho.",
    ],
    ajuda:
      "Em análise, há tempo para escutar o que essa fase significa para você e o que se deseja dela. A ideia não é decidir por você, e sim abrir espaço para que as escolhas sejam mais suas.",
  },
  {
    slug: "ansiedade-e-sono",
    nome: "Ansiedade e mente acelerada",
    chamada: "A cabeça que não desliga, o corpo em alerta e o medo do que pode vir.",
    desenho: "relogio",
    titulo: "Ansiedade e mente acelerada: quando a cabeça não desliga",
    descricao: "Ansiedade, preocupação e estado de alerta constante: o que a escuta psicanalítica pode oferecer. Psicólogo Emersen Evandro, Rio de Janeiro e online.",
    intro:
      "A ansiedade costuma falar de algo que o dia não deixou escutar. Quando a cabeça não desliga e o corpo fica em estado de vigilância, vale perguntar o que está sendo esperado, temido ou adiado. Em muitas pessoas, isso também atrapalha o sono.",
    pontos: [
      "Pensamentos acelerados e sensação de estar sempre em alerta.",
      "Preocupações que voltam, inclusive à noite ou de madrugada.",
      "Tensão no corpo, cansaço e irritação durante o dia.",
      "Medo constante de que algo dê errado.",
    ],
    ajuda:
      "Na análise, escutamos o que a ansiedade vem comunicar e em que momentos ela cresce. Se a dificuldade de dormir é frequente, vale também uma avaliação médica.",
  },
  {
    slug: "desanimo-e-humor",
    nome: "Desânimo e humor",
    chamada: "Tristeza que não passa, apatia e oscilações de humor.",
    desenho: "porta",
    titulo: "Desânimo, depressão e alterações de humor",
    descricao: "Tristeza persistente, desânimo e mudanças de humor: como é o atendimento psicanalítico com o psicólogo Emersen Evandro, no Rio de Janeiro e online.",
    intro:
      "Todo mundo tem dias pesados. Quando a tristeza, a apatia ou as oscilações de humor ficam por semanas e tiram o gosto das coisas, é um sinal para buscar ajuda, sem culpa e sem pressa de “melhorar logo”.",
    pontos: [
      "Perda de interesse em coisas que antes faziam sentido.",
      "Cansaço, isolamento e dificuldade de começar o dia.",
      "Mudanças bruscas de humor ou irritação frequente.",
      "Sensação de vazio ou de não ter para onde ir.",
    ],
    ajuda:
      "A psicanálise oferece um lugar para falar do que dói e escutar o que isso quer dizer. Em alguns casos, o acompanhamento de um médico psiquiatra é importante, e posso conversar com você sobre isso.",
  },
  {
    slug: "perdas-e-luto",
    nome: "Perdas e luto",
    chamada: "Despedidas, mortes e fins que ainda não encontraram palavras.",
    desenho: "pedras",
    titulo: "Perdas e luto: quando a vida segue e você ainda não",
    descricao: "Luto, despedidas e perdas: como a escuta psicanalítica acolhe quem perdeu alguém ou algo importante. Psicólogo Emersen Evandro, Rio e online.",
    intro:
      "Perder alguém, um emprego, uma relação ou um projeto abre um espaço difícil de nomear. Às vezes a vida segue e algo em nós fica parado no ponto da perda. O luto pede um trabalho de elaboração, que não tem prazo nem jeito certo.",
    pontos: [
      "Saudade que aperta em momentos inesperados.",
      "Sensação de que a vida seguiu e você ficou para trás.",
      "Culpa, raiva ou alívio que parecem difíceis de admitir.",
      "Perdas que não foram reconhecidas pelos outros.",
    ],
    ajuda:
      "Na análise, você pode falar da perda quantas vezes precisar. Falar, repetir e elaborar vai dando, aos poucos, outro lugar ao que se perdeu, no tempo de cada um. O meu papel é escutar sem apressar.",
  },
];

export const outrosTemas = ["Compulsão alimentar", "Ansiedade de separação", "Comportamentos de risco", "Estresse", "Família"];

export const abordagem = {
  chapeu: "Psicanálise",
  titulo: ["Falar para ", "poder se ouvir."],
  texto: [
    "A psicanálise oferece um espaço de escuta no qual a palavra pode encontrar lugar. Ao falar, nem sempre dizemos apenas aquilo que sabemos ou pretendemos dizer. Muitas vezes, nossas palavras revelam conflitos, desejos e experiências que ainda não conseguimos compreender.",
    "Na experiência analítica, aquilo que se repete pode começar a ser escutado de outra maneira. Não se trata de encontrar respostas prontas, mas de reconhecer a própria participação na história que se constrói e na maneira como cada um se relaciona com seus desejos, escolhas e vínculos.",
  ],
};

export const emergir = {
  chapeu: "A experiência da análise",
  titulo: ["O que a análise pode ", "fazer emergir."],
  texto: [
    "A análise pode fazer emergir questões, desejos, conflitos e experiências que nem sempre encontram lugar na consciência. Pela palavra e pela escuta, aquilo que antes parecia confuso ou sem sentido pode ganhar novas possibilidades de elaboração.",
    "Não se trata de oferecer respostas prontas, mas de criar condições para que cada sujeito possa reconhecer aspectos de sua história e estabelecer uma relação diferente com aquilo que vive e repete.",
  ],
  passos: [
    { nome: "Uma relação diferente com suas escolhas", texto: "Reconhecer o que se deseja ao escolher.", desenho: "pedras" as DesenhoNome },
    { nome: "Elaboração do que pesa", texto: "Dar palavras ao que nem sempre é só seu.", desenho: "rosa" as DesenhoNome },
    { nome: "Autonomia nas relações", texto: "Dizer sim e não com mais liberdade.", desenho: "chave" as DesenhoNome },
    { nome: "Novas possibilidades", texto: "Olhar para caminhos que pareciam fechados.", desenho: "janela" as DesenhoNome },
  ],
  nota: "São possibilidades, não promessas: cada processo é singular e não há prazo nem resultado garantido.",
};

export const etapas = {
  chapeu: "Como funciona",
  titulo: ["Um caminho feito ", "no seu ritmo."],
  lista: [
    { nome: "Primeira conversa", texto: "Você conta o que trouxe você até aqui, sem precisar chegar com tudo claro." },
    { nome: "Combinados", texto: "Formato, dias, horários e frequência, definidos junto com você." },
    { nome: "Processo de análise", texto: "Você fala livremente, e escutamos juntos o que se repete e o que ganha sentido." },
    { nome: "Mais autonomia", texto: "Escolhas mais suas, com o ritmo e o fim combinados entre nós." },
  ],
};

export const online = {
  chapeu: "Atendimento",
  titulo: ["Onde for melhor ", "para você."],
  texto: "Atendo por vídeo, de onde você estiver, e presencialmente no Rio de Janeiro. As sessões duram de 45 a 50 minutos, e muitas pessoas que atendo estão fora do Rio.",
  itens: [
    { nome: "Online", texto: "Vídeo pelo WhatsApp, Google Meet ou Zoom, com o mesmo cuidado e sigilo do presencial." },
    { nome: "Um canto reservado", texto: "Basta um lugar em que você se sinta à vontade para falar, com internet estável." },
    { nome: "Presencial no Rio", texto: "No Recreio e na Barra da Tijuca. Combinamos o lugar quando agendarmos." },
  ],
  consultorio: "Presencial",
};

export const faq = [
  { p: "O que é a psicanálise e como ela se diferencia de outras terapias?", r: "A psicanálise é uma prática clínica que busca compreender o sujeito para além daquilo que ele conscientemente sabe sobre si. Por meio da palavra e da escuta, procura reconhecer os conflitos, desejos e experiências inconscientes que participam de sua maneira de pensar, sentir, agir e estabelecer relações. Cada abordagem terapêutica possui sua própria orientação e método. Na psicanálise, a singularidade de cada sujeito e sua história ocupam um lugar central." },
  { p: "Como é a primeira sessão?", r: "A primeira sessão é um momento para você falar sobre o que o trouxe até a análise, suas inquietações e aquilo que deseja compreender. Não é necessário chegar com tudo organizado ou saber exatamente o que dizer. É também uma oportunidade para conhecer minha maneira de trabalhar e conversarmos sobre a possibilidade de iniciar um processo analítico." },
  { p: "A terapia online funciona?", r: "Sim. O atendimento online é uma modalidade possível de trabalho clínico, permitindo realizar as sessões por vídeo, com os cuidados necessários à privacidade e ao sigilo profissional. O mais importante é que você disponha de um ambiente reservado, conexão estável e condições para falar com tranquilidade. Na primeira conversa, podemos avaliar se essa modalidade é adequada às suas necessidades." },
  { p: "Com que frequência e por quanto tempo são as sessões?", r: "Cada sessão tem duração aproximada de 45 a 50 minutos. A frequência dos encontros é definida a partir das particularidades de cada caso e dos acordos estabelecidos no processo analítico. Não existe um prazo universal para a análise: cada sujeito tem seu tempo, sua história e seu percurso." },
  { p: "Preciso estar muito mal para buscar análise?", r: "Não. A análise não se destina apenas a quem está atravessando momentos de sofrimento intenso. Muitas pessoas procuram atendimento porque percebem conflitos que se repetem, dificuldades nos relacionamentos, dúvidas sobre suas escolhas ou questões que ainda não conseguiram compreender. Às vezes, a busca começa simplesmente pelo desejo de entender melhor a própria história." },
  { p: "O atendimento é sigiloso?", r: "Sim. O sigilo profissional é um princípio fundamental do exercício da Psicologia e da prática clínica. As informações compartilhadas durante os atendimentos são protegidas pelo Código de Ética Profissional do Psicólogo, respeitadas as disposições éticas e legais aplicáveis." },
  { p: "Quanto custa uma sessão?", r: "Os valores das sessões são informados diretamente pelo WhatsApp ou pela plataforma Doctoralia. Você pode entrar em contato para conhecer os valores, esclarecer suas dúvidas e consultar os horários disponíveis, sem compromisso." },
  { p: "Como agendo e onde são realizados os atendimentos?", r: "O agendamento é feito diretamente pelo WhatsApp ou pela plataforma Doctoralia. Os atendimentos podem ser realizados online, por vídeo, ou presencialmente no Rio de Janeiro, nas regiões do Recreio dos Bandeirantes e da Barra da Tijuca. Após o primeiro contato, conversamos sobre a modalidade, os horários e os demais detalhes do atendimento." },
];

export const faqFim = {
  titulo: "Ainda tem alguma dúvida?",
  texto: "Entre em contato. Será um prazer conversar com você e esclarecer o que for necessário para dar esse primeiro passo.",
  botao: "Conversar pelo WhatsApp",
};

export const contato = {
  chapeu: "Primeiro passo",
  titulo: ["Vamos conversar, ", "sem pressa?"],
  texto: "Se algo aqui fez sentido, você pode dar o primeiro passo com calma. Preencha o que quiser: a mensagem abre pronta no seu WhatsApp.",
  periodos: ["Manhã", "Tarde", "Noite"],
  lugares: ["Online", "Presencial no Rio"],
  mapa: { titulo: "Onde fico", dica: "Toque para usar o mapa", comoChegar: "Como chegar", waze: "Abrir no Waze" },
};

export const conteudos = {
  chapeu: "Conteúdos",
  titulo: ["Para ler ", "com calma."],
  texto: "Textos curtos sobre psicanálise, relações e o dia a dia da clínica. Nada de fórmulas: só um convite para pensar.",
  instagramChamada: "Mais no Instagram",
};

export const paginaAbordagem = {
  titulo: "Psicanálise clínica no Rio de Janeiro e online",
  descricao: "Como funciona a psicanálise clínica com o psicólogo e psicanalista Emersen Evandro de Oliveira, presencial no Rio de Janeiro e online.",
  intro: "A psicanálise não oferece respostas prontas, mas um espaço de escuta, onde cada sujeito pode se confrontar com a própria história e reconhecer o que se repete.",
  blocos: [
    { titulo: "Como trabalho", texto: "Parto da escuta. Você fala livremente do que lhe ocorre, a chamada associação livre, e eu escuto o que se repete e o que ainda não encontrou palavras. As intervenções ajudam você a se escutar e a reconhecer os sentidos que dá ao que vive, sem receita pronta." },
    { titulo: "Formato", texto: "As sessões duram de 45 a 50 minutos e acontecem online, por vídeo, ou presencialmente no Rio de Janeiro. Frequência e horários são definidos em conjunto, e não há promessa de resultado, nem prazo para terminar." },
  ],
};

export const privacidade = {
  intro: "Este site coleta o mínimo possível.",
  itens: [
    { nome: "Minimização", texto: "Não pedimos cadastro nem coletamos dados para você navegar." },
    { nome: "Primeira conversa", texto: "O que você marca na ferramenta “O que te trouxe até aqui?” não é salvo pelo site: serve apenas para montar a mensagem que abre no seu WhatsApp." },
    { nome: "Contato voluntário", texto: "Ao chamar pelo WhatsApp, você decide o que compartilha. O WhatsApp tem a própria política de privacidade." },
    { nome: "Formulário de contato", texto: "O que você digita não é guardado pelo site: serve só para montar a mensagem que abre no WhatsApp." },
    { nome: "Mapa do Google", texto: "O mapa da seção de contato é do Google e só é carregado quando você toca nele. Ao usá-lo, o Google pode registrar a sua visita e usar cookies, conforme a política dele." },
    { nome: "Cookies e métricas", texto: "O site não usa cookies de publicidade nem de rastreamento próprios. Se isso mudar, esta página será atualizada e o seu consentimento será pedido antes." },
    { nome: "Seus direitos", texto: "Acesso, correção e exclusão de dados de contato podem ser pedidos pelo WhatsApp." },
  ],
};

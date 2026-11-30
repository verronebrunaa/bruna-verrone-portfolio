import { ProjectCaseStudy } from "@/types/project";

export const caseStudies: Record<"pt" | "en", Record<string, ProjectCaseStudy>> =
  {
    pt: {
      "grupo-amazonas-website": {
        role: "Atuei como desenvolvedora front-end júnior na Codako, startup do Grupo Amazonas, e ajudei a construir o site do grupo e os sites das marcas.",
        highlights: [
          "Contribuí com o novo site do grupo, focado na venda de carros Zero KM e seminovos.",
          "Ajudei a desenvolver os sites de Fiat, Ford, Jeep, Renault, Peugeot e Citroën.",
          "Trabalhei no CMS que gerencia o conteúdo dos sites.",
        ],
      },
      "codako-website": {
        role: "Como desenvolvedora front-end júnior na Codako, ajudei a construir o site institucional da startup.",
        highlights: [
          "Site focado em apresentar a empresa e os serviços dela.",
          "Interface feita com React e Next.js, com CMS.",
        ],
      },
      "livenergy-website": {
        role: "Criei o site institucional da Liv Energy, empresa nascida da fusão de duas startups do setor de energia: Sunrent e Wattsfy.",
        highlights: [
          "Construí o site da nova empresa em julho de 2025, com React e Next.js.",
          "Sugeri o nome Liv Energy, que foi o mais escolhido pelos clientes.",
        ],
      },
      "livenergy-landingpage": {
        role: "Criei a landing page da Liv Energy para captar novos leads e apresentar os serviços oferecidos.",
        highlights: [
          "Página pensada para captação de leads.",
          "Desenvolvida com React e Next.js.",
        ],
      },
      "odd-novo-website": {
        role: "Desenvolvi o novo site da Odd Data & Design Studio, em Svelte.",
        highlights: [
          "Um site bonito e atrativo, que apresenta a proposta \"Put your data to work\".",
          "Bilíngue, em português e inglês.",
        ],
        outcome: "Site no ar em odd.studio.",
      },
      "odd-data-website": {
        role: "Desenvolvi a atualização do site da Odd Data & Design Studio, uma landing page que apresenta a empresa e os serviços dela.",
        highlights: [
          "Site atualizado em agosto de 2025.",
          "Construído com Svelte e com um visual em glass design.",
        ],
      },
      "procurando-cores-website": {
        role: "Fui responsável pelo site da Julia Santos, professora de artes: além de desenvolver a landing page, também fiz o papel de design, já que o projeto não tinha uma pessoa de design.",
        highlights: [
          "Entendi com ela a identidade visual que já existia e o que ela queria transformar no novo site.",
          "Alinhei com ela quais animações seriam possíveis de fazer.",
          "Construí o CMS para ela atualizar o site sempre que precisar.",
          "Landing page desenvolvida com Svelte.",
        ],
      },
      "mario-jump-game": {
        role: "Desenvolvi um jogo inspirado no Mario, com JavaScript, HTML e CSS.",
        highlights: [
          "Personagem que pula, mostrando o desenvolvimento básico de jogos com JavaScript.",
        ],
      },
      "portfolio-basic": {
        role: "Desenvolvi um portfólio básico com HTML e CSS.",
        highlights: [
          "Usei o projeto para testar habilidades de front-end e o fluxo de deploy pelo GitHub.",
        ],
      },
      "links-project": {
        role: "Criei um clone do Linktree com HTML, CSS e JavaScript.",
        highlights: ["Uma única página para compartilhar vários links."],
      },
      "convite-aniversario": {
        role: "Criei o site do meu aniversário, em formato de stories, para os convidados confirmarem presença.",
        highlights: [
          "Contagem regressiva até a festa e detalhes do dia e do local.",
          "Dicas de presente.",
          "Formulário para confirmar presença, informar quantas pessoas vão e deixar um recado.",
        ],
        outcome: "Em uso pelos meus convidados.",
      },
      "backend-blog-pessoal": {
        role: "Desenvolvi o back-end do Bookgram como trabalho de conclusão do bootcamp da Generation Brasil.",
        highlights: [
          "API em Java com Spring Boot.",
          "Documentação da API com Swagger.",
        ],
      },
      "frontend-bookgram": {
        role: "Desenvolvi o front-end do Bookgram, projeto final do bootcamp da Generation Brasil.",
        highlights: [
          "Aplicação em React onde usuários criam e compartilham postagens sobre livros.",
        ],
      },
      "front-end-generation": {
        role: "Desenvolvi um portfólio com HTML, CSS e JavaScript durante o bootcamp da Generation Brasil.",
        highlights: ["Entregue como parte do trabalho de conclusão do curso."],
      },
      "java-estudos": {
        role: "Resolvi uma lista de exercícios de Java durante o bootcamp da Generation Brasil.",
        highlights: ["Exercícios de lógica de programação em Java."],
      },
      bootstrap: {
        role: "Criei um blog de viagens com Bootstrap para a disciplina de Web Design da Facens.",
        highlights: ["Layout responsivo feito com Bootstrap."],
      },
      "pagina-pessoal": {
        role: "Desenvolvi uma página pessoal com HTML e CSS para a aula de web design da Engenharia da Computação na Facens.",
        highlights: ["Feita só com HTML e CSS."],
      },
      "motel-api": {
        role: "Desenvolvi uma API de back-end para um aplicativo de motel.",
        highlights: ["Construída com C# e ASP.NET Core."],
      },
    },
    en: {
      "grupo-amazonas-website": {
        role: "I worked as a junior front-end developer at Codako, a Grupo Amazonas startup, helping build the group's website and the brand websites.",
        highlights: [
          "Contributed to the group's new website, focused on selling brand-new (0km) and pre-owned cars.",
          "Helped develop the websites for Fiat, Ford, Jeep, Renault, Peugeot and Citroën.",
          "Worked on the CMS that manages the sites' content.",
        ],
      },
      "codako-website": {
        role: "As a junior front-end developer at Codako, I helped build the startup's institutional website.",
        highlights: [
          "Site focused on presenting the company and its services.",
          "Interface built with React and Next.js, with a CMS.",
        ],
      },
      "livenergy-website": {
        role: "I created the institutional website for Liv Energy, a company born from the merger of two energy startups: Sunrent and Wattsfy.",
        highlights: [
          "Built the new company's website in July 2025, with React and Next.js.",
          "Suggested the name Liv Energy, which was the one clients chose most.",
        ],
      },
      "livenergy-landingpage": {
        role: "I created Liv Energy's landing page to capture new leads and present the services offered.",
        highlights: [
          "Page designed for lead capture.",
          "Built with React and Next.js.",
        ],
      },
      "odd-novo-website": {
        role: "I developed the new Odd Data & Design Studio website, in Svelte.",
        highlights: [
          "A beautiful, attractive site that presents the \"Put your data to work\" proposal.",
          "Bilingual, in Portuguese and English.",
        ],
        outcome: "Site live at odd.studio.",
      },
      "odd-data-website": {
        role: "I developed the update of the Odd Data & Design Studio website, a landing page that presents the company and its services.",
        highlights: [
          "Website updated in August 2025.",
          "Built with Svelte and a glass design look.",
        ],
      },
      "procurando-cores-website": {
        role: "I was responsible for the website of Julia Santos, an art teacher: besides developing the landing page, I also took on the design role, since the project had no designer.",
        highlights: [
          "Worked with her to understand the visual identity she already had and what she wanted to transform in the new site.",
          "Aligned with her on which animations would be possible.",
          "Built the CMS so she can update the site whenever she needs.",
          "Landing page built with Svelte.",
        ],
      },
      "mario-jump-game": {
        role: "I developed a Mario-inspired game with JavaScript, HTML and CSS.",
        highlights: [
          "A character that jumps, showing the basics of game development with JavaScript.",
        ],
      },
      "portfolio-basic": {
        role: "I developed a basic portfolio with HTML and CSS.",
        highlights: [
          "Used the project to test front-end skills and the deploy flow through GitHub.",
        ],
      },
      "links-project": {
        role: "I built a Linktree clone with HTML, CSS and JavaScript.",
        highlights: ["A single page to share multiple links."],
      },
      "convite-aniversario": {
        role: "I built my birthday site, in a stories format, for guests to confirm attendance.",
        highlights: [
          "Countdown to the party and details about the day and venue.",
          "Gift tips.",
          "Form to confirm attendance, say how many people are coming and leave a note.",
        ],
        outcome: "In use by my guests.",
      },
      "backend-blog-pessoal": {
        role: "I developed the Bookgram back-end as the final project of the Generation Brasil bootcamp.",
        highlights: [
          "API built in Java with Spring Boot.",
          "API documentation with Swagger.",
        ],
      },
      "frontend-bookgram": {
        role: "I developed the Bookgram front-end, the final project of the Generation Brasil bootcamp.",
        highlights: [
          "React application where users create and share posts about books.",
        ],
      },
      "front-end-generation": {
        role: "I developed a portfolio with HTML, CSS and JavaScript during the Generation Brasil bootcamp.",
        highlights: ["Delivered as part of the course's final paper."],
      },
      "java-estudos": {
        role: "I solved a list of Java exercises during the Generation Brasil bootcamp.",
        highlights: ["Programming logic exercises in Java."],
      },
      bootstrap: {
        role: "I built a travel blog with Bootstrap for the Web Design course at Facens.",
        highlights: ["Responsive layout built with Bootstrap."],
      },
      "pagina-pessoal": {
        role: "I developed a personal page with HTML and CSS for the web design class of the Computer Engineering course at Facens.",
        highlights: ["Built with just HTML and CSS."],
      },
      "motel-api": {
        role: "I developed a back-end API for a motel application.",
        highlights: ["Built with C# and ASP.NET Core."],
      },
    },
  };

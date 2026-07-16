import type { Translations } from "../types";

export const ptBR: Translations = {
  meta: {
    title: "Diego Harrison — Engenheiro de Software .NET & Analista de Sistemas",
    description:
      "Engenheiro de Software com 10 anos de experiência como desenvolvedor, sendo 7 em backend .NET, APIs e microsserviços, com foco em IA generativa e desenvolvimento aumentado por agentes de IA como Cursor, Kiro, Claude e Codex.",
  },
  personal: {
    shortHeadline: "Engenheiro de Software .NET",
    headlineSuffix: " e Analista de Sistemas",
    tagline:
      "Construo APIs e microsserviços escaláveis em .NET e potencializo a entrega com IA generativa e agentes de IA como Cursor, Kiro, Claude e Codex.",
    location: "Caucaia, CE, Brasil",
    availability: "Disponível para oportunidades",
  },
  nav: {
    about: "Sobre",
    experience: "Experiência",
    expertise: "Expertise",
    techStack: "Stack",
    highlights: "Destaques",
    contact: "Contato",
  },
  hero: {
    contactMe: "Entre em Contato",
    downloadResume: "Baixar Currículo",
    viewLinkedIn: "Ver LinkedIn",
    scroll: "Rolar",
  },
  about: {
    label: "Sobre",
    title: "Engenharia backend com foco em escala e performance",
    description:
      "Apaixonado por construir APIs e sistemas confiáveis, bem arquitetados e preparados para escalar.",
    whoIAm: "Quem Sou",
    paragraphs: [
      "Sou engenheiro de software com 10 anos de experiência em desenvolvimento de software, sendo 7 anos dedicados ao backend .NET e à construção de APIs, criando aplicações escaláveis, integrações entre sistemas e soluções orientadas a performance.",
      "Tenho forte vivência com arquitetura de software — microsserviços, Clean Architecture, DDD e CQRS — além de sólida atuação com bancos de dados relacionais, otimização de queries e boas práticas de desenvolvimento. Atuo com metodologias ágeis, code review e times multidisciplinares.",
      "Atualmente foco em IA generativa e desenvolvimento aumentado por IA: uso no dia a dia agentes como Cursor, Kiro, Claude e Codex (além de GitHub Copilot e outros), com workflows multi-agente, MCP, RAG e engenharia de contexto para acelerar a entrega sem abrir mão de qualidade e governança.",
    ],
    education: "Formação",
    educationItems: [
      {
        degree: "Bacharelado em Sistemas de Informação",
        status: "Faculdade Lourenço Filho — Fortaleza, CE",
      },
      {
        degree: "Inglês — Nível B1/B2",
        status: "Cambly & Duolingo",
      },
    ],
    coreExpertise: "Expertise Principal",
    expertise: [
      "Engenharia de Software .NET",
      "IA Generativa",
      "Desenvolvimento Aumentado por IA",
      "Agentes de IA (Cursor, Kiro, Claude, Codex)",
      "APIs REST",
      "Microsserviços",
      "Clean Architecture",
      "Domain-Driven Design (DDD)",
      "CQRS & MediatR",
      "Mensageria (RabbitMQ, Kafka)",
      "Otimização de Bancos de Dados",
      "Metodologias Ágeis",
    ],
  },
  experience: {
    label: "Experiência",
    title: "10 anos de carreira, 7 dedicados ao .NET",
    description:
      "Da modernização de plataformas legadas a arquiteturas de microsserviços — em fintech, transporte, varejo, indústria e gestão pública.",
    jobs: [
      {
        role: "Engenheiro de Software .NET Sênior",
        period: "Out 2025 – Mai 2026",
        highlights: [
          "Projeto de escopo fechado para líder nacional em soluções de gestão pública",
          "Desenvolvimento de APIs e microsserviços em .NET Core",
          "Aplicação de DDD, CQRS, MediatR e Clean Architecture",
          "Mensageria e persistência com MongoDB e SQL Server",
          "Desenvolvimento aumentado por IA com Cursor, Kiro, Claude e Codex",
          "Front-end em React e entregas via Azure DevOps (Kanban)",
        ],
      },
      {
        role: "Desenvolvedor .NET",
        period: "Fev 2023 – Set 2025",
        highlights: [
          "API e microsserviços para cliente do setor de locação de veículos",
          "Arquitetura com DDD, CQRS, MediatR e Clean Architecture",
          "Testes unitários e mensageria entre serviços",
          "Persistência com MongoDB e SQL Server; front-end em Angular",
          "Fluxo ágil (Scrum) com Git/GitFlow e Azure DevOps",
        ],
      },
      {
        role: "Desenvolvedor .NET",
        period: "Jan 2022 – Jun 2023",
        highlights: [
          "Aplicação web de transporte urbano da empresa",
          "APIs em ASP.NET Web API e .NET Core com microsserviços",
          "Mensageria com RabbitMQ e MassTransit",
          "Persistência com DynamoDB, Redis, PostgreSQL e SQL Server",
          "Autenticação com Amazon Cognito e pipelines no Azure DevOps",
        ],
      },
      {
        role: "Desenvolvedor .NET",
        period: "Nov 2021 – Jan 2023",
        highlights: [
          "Desenvolvimento para clientes da consultoria, como Unidas e Farmácias Araújo",
          "Microsserviços em .NET Core e Node.js",
          "Mensageria com RabbitMQ e Kafka",
          "CQRS, MediatR e Clean Architecture; front-end em Angular",
          "Containerização com Docker e entregas via Azure DevOps",
        ],
      },
      {
        role: "Analista Desenvolvedor .NET",
        period: "Dez 2020 – Nov 2021",
        highlights: [
          "Fábrica de software: melhorias, novas APIs e manutenção de aplicações",
          "Atuação na equipe de desenvolvimento do cliente Pague Menos",
          "Implantação de APIs e worker services",
          "Manutenção de aplicações atuais e legadas (.NET Core / .NET Framework)",
          "Front-end em React.js; mensageria com RabbitMQ",
        ],
      },
      {
        role: "Desenvolvedor Full Stack (Freelancer)",
        period: "Abr 2021 – Set 2021",
        highlights: [
          "Evolução e manutenção da plataforma do cliente Midway",
          "Back-end em Node.js e front-end em React.js",
          "Persistência em PostgreSQL",
          "Fluxo ágil com Git e Azure DevOps",
        ],
      },
      {
        role: "Desenvolvedor Pleno ASP.NET / .NET Core",
        period: "Dez 2019 – Dez 2020",
        highlights: [
          "Desenvolvimento na plataforma financeira da FitBank (fintech)",
          "APIs REST e microsserviços em .NET Core / .NET Framework",
          "ASP.NET MVC e front-end com jQuery",
          "Containerização com Docker e persistência em SQL Server",
          "Fluxo ágil (Scrum) com Git e Azure DevOps",
        ],
      },
      {
        role: "Desenvolvedor Jr",
        period: "Abr 2019 – Dez 2019",
        highlights: [
          "Terceirizado na CSP (Companhia Siderúrgica do Pecém)",
          "Desenvolvimento e manutenção no sistema MES (Manufacturing Execution System)",
          "Funcionalidades móveis e Progressive Web Apps (PWAs)",
          "Node.js, Express.js, React.js e jQuery",
          "Integração com Oracle/PL-SQL e documentação de processos",
        ],
      },
      {
        role: "Analista Desenvolvedor Jr",
        period: "Jul 2016 – Abr 2019",
        highlights: [
          "Sistemas web e mobile: projetos civis, obras, administrativo-financeiro e RH",
          "Levantamento de requisitos em projetos internos",
          "Web com PHP, JavaScript, jQuery e Bootstrap",
          "Mobile com Android nativo (Java) e Ionic 1 / AngularJS",
          "Bancos de dados SQL e sistemas em Delphi",
        ],
      },
    ],
  },
  architecture: {
    label: "Arquitetura & Engenharia",
    title: "Expertise técnica que escala",
    description:
      "Especialização nos padrões e práticas que sustentam sistemas backend confiáveis e de fácil manutenção.",
    items: [
      {
        title: "Microsserviços & APIs REST",
        description:
          "Projeto e desenvolvimento de microsserviços e APIs REST desacoplados, com fronteiras claras de domínio e foco em escalabilidade.",
      },
      {
        title: "Clean Architecture & DDD",
        description:
          "Aplicação de Domain-Driven Design e Clean Architecture para manter o código organizado, testável e alinhado às regras de negócio.",
      },
      {
        title: "CQRS, MediatR & Design Patterns",
        description:
          "Separação de leitura e escrita com CQRS e MediatR, além de padrões de projeto para soluções robustas e de fácil evolução.",
      },
      {
        title: "Mensageria & Performance",
        description:
          "Comunicação assíncrona com RabbitMQ, Kafka e MassTransit, somada à otimização de queries e análise de performance.",
      },
      {
        title: "Cloud & DevOps",
        description:
          "Containerização com Docker e automação de builds, releases e pipelines CI/CD no Azure DevOps.",
      },
      {
        title: "Desenvolvimento Aumentado por IA",
        description:
          "Uso de agentes de IA como Cursor, Kiro, Claude e Codex, com workflows multi-agente, MCP e RAG para acelerar a entrega mantendo qualidade e governança.",
      },
    ],
  },
  techStack: {
    label: "Stack Tecnológica",
    title: "Ferramentas e tecnologias que utilizo",
    description:
      "Stack consolidada ao longo de 10 anos de carreira — 7 deles em backend .NET — agora somada a IA generativa e agentes de código no dia a dia.",
    categories: {
      backend: "Backend",
      frontend: "Frontend",
      cloud: "Cloud & DevOps",
      messaging: "Mensageria",
      databases: "Bancos de Dados",
      ai: "IA & Agentes",
    },
  },
  highlights: {
    label: "Destaques",
    title: "Impacto em engenharia",
    description:
      "Áreas onde entreguei valor construindo e mantendo sistemas backend em diferentes setores.",
    items: [
      {
        title: "7 Anos com .NET, 10 de Carreira",
        description:
          "10 anos como desenvolvedor de software, sendo 7 construindo APIs e serviços em C#, .NET Core e .NET Framework para produtos de diferentes portes.",
        metric: "7 anos .NET",
      },
      {
        title: "Microsserviços & Arquitetura Limpa",
        description:
          "Design e evolução de ecossistemas de microsserviços com DDD, CQRS, MediatR e Clean Architecture.",
        metric: "DDD + CQRS",
      },
      {
        title: "Performance & Bancos de Dados",
        description:
          "Otimização de queries e modelagem em bancos relacionais e NoSQL para sistemas orientados a performance.",
        metric: "SQL + NoSQL",
      },
      {
        title: "Fintech & Setores Críticos",
        description:
          "Atuação em plataformas financeiras e sistemas críticos, como FitBank, transporte urbano e gestão pública.",
        metric: "FinTech",
      },
      {
        title: "Versatilidade Full Stack",
        description:
          "Entrega ponta a ponta quando necessário, com React, Angular e Node.js além do backend .NET.",
        metric: "React + Angular",
      },
      {
        title: "Desenvolvimento com IA Generativa",
        description:
          "Uso diário de agentes de IA — Cursor, Kiro, Claude e Codex — com workflows multi-agente, MCP e RAG para acelerar a engenharia com qualidade.",
        metric: "Cursor · Claude · Codex",
      },
    ],
  },
  contact: {
    label: "Contato",
    title: "Vamos construir algo juntos",
    description:
      "Aberto a oportunidades como Desenvolvedor / Analista de Sistemas backend .NET. Baseado em Caucaia/Fortaleza, CE — disponível para trabalho remoto.",
    getInTouch: "Fale comigo",
    body: "Seja para uma vaga de desenvolvimento backend ou para discutir arquitetura, APIs e microsserviços — vai ser um prazer conversar.",
    sendEmail: "Enviar E-mail",
    email: "E-mail",
    linkedin: "LinkedIn",
    github: "GitHub",
  },
  footer: {
    role: "Engenheiro de Software .NET",
  },
  resume: {
    summary: "Resumo",
    experience: "Experiência",
    education: "Formação",
    technologies: "Tecnologias",
    print: "Imprimir / Salvar como PDF",
    back: "Voltar ao Portfólio",
  },
};

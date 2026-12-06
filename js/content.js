// ---------------------------------------------------------------------------
// All editable content lives here. Edit this file to update the site —
// no HTML/CSS knowledge required.
// ---------------------------------------------------------------------------

const CONTENT = {

  name: "Leonardo Cordeiro Sutil",

  githubUsername: "leodah20",


  // Newest first. Build Engenharia uses `roles` (an array) to show a real
  // promotion; every other entry uses the flat role/period/current shape.
  experience: [
    {
      company: "Build Engenharia",
      roles: [
        { title: "Analista de Redes Jr.", period: "jul. 2026 - atual", current: true },
        { title: "Estagiário em Infraestrutura de TI e Automação Predial", period: "set. 2025 - jul. 2026", current: false }
      ],
      desc: "Atuação em infraestrutura de TI, redes corporativas e automação predial.",
      highlights: [
        "Servidores: montagem de hardware, instalação e configuração de Windows Server e Ubuntu Server; DHCP, DNS e servidor de arquivos; virtualização com VMware ESXi e Hyper-V.",
        "Redes corporativas: switches Cisco e HP, roteadores MikroTik, pfSense e FortiGate; VLANs, regras de firewall, monitoramento via SNMP e Zabbix e diagnóstico de incidentes.",
        "Automação predial e segurança: CFTV, controle de acesso e controladores lógicos programáveis (CLPs)."
      ]
    },
    {
      company: "Subway",
      role: "Atendimento ao cliente",
      period: "jun. 2024 - mar. 2025",
      current: false,
      desc: "Atendimento direto ao cliente e operação de caixa em ambiente de alto volume."
    },
    {
      company: "Lemos e Lemos Assessoria em Segurança do Trabalho",
      role: "Estagiário de engenharia",
      period: "dez. 2021 - abr. 2022",
      current: false,
      desc: "Suporte administrativo: relatórios técnicos, controle de contas a pagar e receber e prazos contratuais."
    },
    {
      company: "Incubadora Tecnológica UTFPR",
      role: "Bolsista de gestão",
      period: "nov. 2020 - nov. 2021",
      current: false,
      desc: "Suporte a startups em incubação: acompanhamento de indicadores, relatórios técnicos e gerenciais."
    }
  ],

  education: [
    {
      title: "Bacharelado em Ciência da Computação",
      place: "Universidade Paulista (UNIP), São Paulo",
      period: "ago. 2022 - jul. 2026",
      current: false,
      desc: "Formação concluída, conciliada com atuação prática em infraestrutura de TI."
    }
  ],

  skills: [
    {
      category: "redes",
      items: ["TCP/IP", "VLANs", "DHCP / DNS", "SNMP", "Wireshark", "Cabeamento estruturado", "Cisco Packet Tracer"]
    },
    {
      category: "servidores_e_virtualizacao",
      items: ["Windows Server 2016/2019/2022", "Linux Ubuntu Server", "VMware ESXi", "Hyper-V", "File Server", "Active Directory"]
    },
    {
      category: "seguranca_e_firewall",
      items: ["pfSense", "FortiGate", "Zabbix (monitoramento)", "Controle de acesso", "CFTV", "VPN", "Hardening basico"]
    },
    {
      category: "equipamentos",
      items: ["Switches Cisco / HP", "Roteadores MikroTik", "CLPs (automacao predial)"]
    },
    {
      category: "linguagens_e_dev",
      items: ["Python", "Java", "JavaScript", "HTML5 / CSS3", "Git / GitHub", "Bash"]
    },
    {
      category: "idiomas",
      items: ["Ingles - C2 Proficient (Cambridge / EF SET 75/100)"]
    }
  ],

  // featured: true => rendered as a lit LED card in the "featured" row.
  // Everything else renders as a compact dim-LED pill. Keep featured to a
  // small set (3) or the LED wall stops reading as "featured".
  certifications: [
    { name: "AWS Educate: Introduction to Generative AI", issuer: "Amazon Web Services", date: "mar. 2025", featured: true },
    { name: "Conceitos Basicos de Redes", issuer: "Cisco Networking Academy", date: "22 mai. 2026", featured: true },
    { name: "Treinamento Invenzi W-Access", issuer: "Invenzi", date: "18 mai. 2026 (valido ate 18/06/2028)", featured: true },
    { name: "Comecando com o Cisco Packet Tracer", issuer: "Cisco Networking Academy", date: "16 abr. 2026" },
    { name: "Linux Essentials", issuer: "Cisco Networking Academy (NDG)", date: "22 mai. 2026" },
    { name: "Linux Unhatched", issuer: "Cisco Networking Academy (NDG)", date: "22 mai. 2026" },
    { name: "C++ Essentials 1", issuer: "Cisco Networking Academy (C++ Institute)", date: "27 mai. 2026" },
    { name: "Introducao a Ciberseguranca com o Santander", issuer: "Santander Brasil", date: "abr. 2025" },
    { name: "Fundamentos de HTTP para Desenvolvedores", issuer: "LinkedIn Learning", date: "03 abr. 2025" },
    { name: "Seguranca da Informacao e a Protecao de Dados nos Dias Atuais", issuer: "Universidade Paulista (palestra)", date: "21 out. 2024" },
    { name: "Integrando Inteligencia Artificial nas Empresas", issuer: "Universidade Paulista (palestra)", date: "31 out. 2024" },
    { name: "EFSET English Certificate 75/100 (C2 Proficient)", issuer: "EF SET", date: "22 set. 2021" }
  ],

  // Closed scopes: archived studies and completed academic deliverables.
  projects: [
    {
      name: "Chatbot acadêmico",
      period: "2025–2026",
      kind: "TCC em equipe · Concluído",
      desc: "Desenvolvi o front-end administrativo e a integração com a API para gestão de avisos, calendário e conteúdo acadêmico. A demonstração é estática.",
      stack: ["Python", "Flask", "Jinja2", "REST"],
      demo: "chatbot-front-demo/",
      link: "https://github.com/leodah20/chatbot-front"
    },
    {
      name: "Pokémon Trainer Companion",
      period: "2026",
      kind: "Protótipo Android · Estudo concluído",
      desc: "Explorei um overlay de leitura de tela no Android usando OCR e um backend para interpretar o resultado. O recorte é a arquitetura do protótipo, não um aplicativo em manutenção.",
      stack: ["React Native", "TypeScript", "Kotlin", "NestJS"],
      link: "https://github.com/leodah20/pokemon-trainer-companion",
      blog: "blog/pokemon-trainer-companion/"
    },
    {
      name: "VZBet",
      period: "2026",
      kind: "Modelagem de produto · Estudo concluído",
      desc: "Modelei palpites e pontuação para futebol de várzea. O estudo documenta as regras e como evitar calcular o mesmo resultado mais de uma vez.",
      stack: ["NestJS", "Prisma", "PostgreSQL", "React"],
      link: "https://github.com/leodah20/vzbet",
      blog: "blog/vzbet/"
    },
    {
      name: "Ecofuturo",
      period: "2026",
      kind: "Projeto acadêmico · Concluído",
      desc: "Site sobre energia renovável no Brasil, com gráficos comparativos, calculadora de carbono, simulador solar e quiz.",
      stack: ["HTML", "CSS", "JavaScript", "Chart.js"],
      demo: "https://leodah20.github.io/EcoFuturo/",
      link: "https://github.com/leodah20/EcoFuturo"
    },
    {
      name: "Claude Remote Server",
      period: "2026",
      kind: "Laboratório de redes · Estudo concluído",
      desc: "Montei um laboratório para continuar sessões de desenvolvimento de outro dispositivo e documentei a escolha da VPN e os limites do ambiente.",
      stack: ["Linux", "SSH", "WireGuard", "RouterOS"],
      link: "https://github.com/leodah20/claude-remote-server",
      blog: "blog/claude-remote-server/"
    }
  ],

  contact: [
    { label: "github",   value: "github.com/leodah20",                          href: "https://github.com/leodah20" },
    { label: "linkedin", value: "linkedin.com/in/leonardo-cordeiro-sutil",       href: "https://www.linkedin.com/in/leonardo-cordeiro-sutil" },
    { label: "blog",     value: "Blog de estudos",                             href: "blog/" },
    { label: "Medium",   value: "medium.com/@leoh.cordeiros",                   href: "https://medium.com/@leoh.cordeiros" },
    { label: "email",    value: "leoh.cordeiros@gmail.com",                      href: "mailto:leoh.cordeiros@gmail.com" }
  ]

};

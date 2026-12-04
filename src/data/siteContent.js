// src/data/siteContent.js

export const NAV_LINKS = [
  { label: 'Início', path: '/' },
  { label: 'NR-11', path: '/nr11' },
  { label: 'NR-12', path: '/nr12' },
  { label: 'NR-35', path: '/nr35' },
  { label: 'NR-1', path: '/nr1' },
  { label: 'Soluções & Tech', path: '/solucoes' },
  { label: 'Projetos', path: '/projetos' },
  { label: 'Sobre', path: '/sobre' },
  { label: 'Simulações', path: '/simulacoes' },
];

export const CONTATOS = {
  whatsappPrincipal: '5511943336953',
  telefoneJohn: '(11) 94333-6953',
  nomeJohn: 'Eng. John Hendriu',
  telefoneNadia: '(11) 99656-4381',
  nomeNadia: 'Nádia Morais',
  emailComercial: 'comercial@thebestengprod.com.br',
  emailJohn: 'john@thebestengprod.com.br',
  instagram: '@thebest.engprod',
  site: 'thebestengprod.com.br',
};

export const CLIENTES = [
  'CAPEV - Centro de Amparo à Pesquisa Veterinária',
  'Cruzense',
  'DNA',
  'Frio Ar Climatec',
  'G-System',
  'TGS Construções',
  'Construtora Gelan',
  'Construtora GSN',
  'Centro Oncológico',
  'Marfan Empreendimentos',
  'Spy Car',
  'Sarcon Engenharia e Construções',
  'AICL',
  'Tamany',
  'Ibrasil',
  'Ecolab',
];

export const CONTEUDO_ROTAS = {
  // NR-1 - GESTÃO DE RISCOS PSICOSSOCIAIS
  nr1: {
    badge: 'NR-1 E GESTÃO DE RISCOS PSICOSSOCIAIS',
    titulo: 'Adequação à NR-1 e Gestão de Riscos Psicossociais',
    subtitulo:
      'Identificamos, avaliamos e ajudamos sua empresa a gerenciar riscos psicossociais no ambiente de trabalho, promovendo saúde ocupacional e conformidade com as exigências legais.',
    dorVsSolucao: [
      {
        dor: 'Falta de identificação dos riscos psicossociais no ambiente de trabalho.',
        solucao: 'Diagnóstico e avaliação dos fatores de risco psicossociais relacionados ao trabalho.',
      },
      {
        dor: 'Ausência de acompanhamento e documentação dos riscos ocupacionais.',
        solucao: 'Integração dos riscos identificados ao Gerenciamento de Riscos Ocupacionais (GRO/PGR).',
      },
      {
        dor: 'Falta de orientação para prevenção de problemas relacionados à organização do trabalho.',
        solucao: 'Planos de ação, acompanhamento e medidas preventivas para melhoria do ambiente de trabalho.',
      },
    ],
    etapas: [
      {
        numero: '01',
        titulo: 'Diagnóstico',
        desc: 'Levantamento inicial das condições e fatores de risco.',
      },
      {
        numero: '02',
        titulo: 'Avaliação',
        desc: 'Identificação e avaliação dos riscos psicossociais.',
      },
      {
        numero: '03',
        titulo: 'Planejamento',
        desc: 'Definição de medidas preventivas e planos de ação.',
      },
      {
        numero: '04',
        titulo: 'Implementação',
        desc: 'Aplicação das medidas de prevenção na empresa.',
      },
      {
        numero: '05',
        titulo: 'Monitoramento',
        desc: 'Acompanhamento contínuo e revisão das ações.',
      },
    ],
    espacosImagem: [
      {
        id: 'nr1-capacitacao',
        src: '/images/nr1-workshop.jpg',
        legenda: 'Capacitação e workshop sobre riscos psicossociais e liderança.',
        proporcao: 'aspect-video',
      },
      {
        id: 'nr1-indicadores',
        src: '/images/nr1-dashboard.png',
        legenda: 'Painel de acompanhamento de indicadores psicossociais.',
        proporcao: 'aspect-video',
      },
    ],
  },

  // NR-11 - MOVIMENTAÇÃO DE CARGAS
  nr11: {
    badge: 'MOVIMENTAÇÃO DE CARGAS E EQUIPAMENTOS',
    titulo: 'Operação segura de Empilhadeiras e Talhas dentro da NR-11',
    subtitulo:
      'Falhas na movimentação de materiais geram tombamentos, colisões, danos a cargas e interdições. Capacitamos operadores na prática — inclusive com Realidade Virtual — e adequamos seus equipamentos às exigências legais.',
    dorVsSolucao: [
      {
        dor: 'Risco de colisões, quedas de carga e acidentes graves no pátio ou galpão.',
        solucao: 'Treinamento teórico e prático em campo + simulações de risco em Realidade Virtual (VR).',
      },
      {
        dor: 'Operadores sem reciclagem válida ou certificados vencidos em auditorias.',
        solucao: 'Formação e reciclagem completas de NR-11 (Empilhadeiras e Talhas) com certificação técnica.',
      },
      {
        dor: 'Equipamentos de içamento e transporte sem inspeção ou sinalização adequada.',
        solucao: 'Checklist técnico, plano de inspeção periódica, APR e sinalização operacional.',
      },
    ],
    frentesAtuacao: [
      {
        titulo: 'NR-11 Empilhadeiras',
        desc: 'Formação e reciclagem prática de operação, estabilidade, checklist diário e direção defensiva.',
      },
      {
        titulo: 'NR-11 Talhas e Pontes',
        desc: 'Içamento seguro de cargas, amarração, limites de capacidade e prevenção de quedas.',
      },
      {
        titulo: 'Simulação em Realidade Virtual',
        desc: 'Treinamento imersivo com óculos VR para vivenciar situações críticas sem risco físico.',
      },
      {
        titulo: 'Documentação e Liberação',
        desc: 'Emissão de APR, PT, procedimentos operacionais e laudos de inspeção.',
      },
    ],
    espacosImagem: [
      {
        id: 'nr11-empilhadeira',
        src: '/images/sst-empilhadeira.jpg',
        legenda: 'Aula prática de operação e reciclagem de Empilhadeiras (NR-11).',
        proporcao: 'aspect-[4/3]',
      },
      {
        id: 'nr11-vr',
        src: '/images/sst-vr.jpg',
        legenda: 'Operador em treinamento imersivo com Óculos VR na empilhadeira.',
        proporcao: 'aspect-[4/3]',
      },
    ],
  },

  // NR-12 - SEGURANÇA EM MÁQUINAS E EQUIPAMENTOS
  nr12: {
    badge: 'SEGURANÇA EM MÁQUINAS E EQUIPAMENTOS',
    titulo: 'Adequação à NR-12: segurança e proteção de máquinas e equipamentos',
    subtitulo:
      'Avaliamos máquinas e equipamentos, identificamos riscos operacionais e desenvolvemos soluções técnicas para proteger trabalhadores, adequar sistemas de segurança e melhorar as condições de operação.',
    dorVsSolucao: [
      {
        dor: 'Máquinas com partes móveis expostas, oferecendo riscos de cortes, esmagamentos e aprisionamentos.',
        solucao: 'Análise de riscos e implementação de proteções físicas, como grades, barreiras e dispositivos de segurança.',
      },
      {
        dor: 'Ausência ou inadequação de dispositivos de segurança, sensores e sistemas de parada de emergência.',
        solucao: 'Avaliação e adequação dos sistemas de segurança, incluindo intertravamentos, sensores e dispositivos de parada.',
      },
      {
        dor: 'Falta de documentação técnica, procedimentos e registros relacionados à segurança das máquinas.',
        solucao: 'Elaboração e organização de documentação técnica, inventários, apreciações de risco e procedimentos de operação.',
      },
    ],
    frentesAtuacao: [
      {
        titulo: 'Análise de Riscos',
        desc: 'Identificação de perigos, avaliação de riscos e definição de medidas de prevenção para máquinas e equipamentos.',
      },
      {
        titulo: 'Proteções Físicas',
        desc: 'Adequação de proteções fixas e móveis, grades de segurança e barreiras de proteção.',
      },
      {
        titulo: 'Sistemas de Segurança',
        desc: 'Avaliação e adequação de sensores, intertravamentos, comandos e dispositivos de parada de emergência.',
      },
      {
        titulo: 'Documentação Técnica',
        desc: 'Inventário de máquinas, apreciação de riscos, procedimentos de segurança e documentação técnica aplicável.',
      },
    ],
    espacosImagem: [
      {
        id: 'nr12-protecao-maquinas',
        src: '/images/nr12-depois.jpg',
        legenda: 'Proteções físicas e adequação de máquinas conforme NR-12.',
        proporcao: 'aspect-[4/3]',
      },
      {
        id: 'nr12-sistema-seguranca',
        src: '/images/nr12-painel.jpg',
        legenda: 'Sistemas de segurança, sensores e dispositivos de proteção.',
        proporcao: 'aspect-[4/3]',
      },
    ],
  },

  // NR-35 - TRABALHO EM ALTURA
  nr35: {
    badge: 'SEGURANÇA EM TRABALHO EM ALTURA',
    titulo: 'Zero improviso acima de 2 metros: capacitação prática e liberação NR-35',
    subtitulo:
      'Quedas em altura estão entre as principais causas de afastamentos graves na indústria e na construção. Preparamos sua equipe com prática real em andaimes, sistemas de ancoragem e documentação completa.',
    dorVsSolucao: [
      {
        dor: 'Equipes executando serviços em telhados, andaimes ou estruturas sem análise de risco.',
        solucao: 'Elaboração de APR, Permissão de Trabalho (PT) e visitas técnicas diretamente na obra ou planta.',
      },
      {
        dor: 'Uso incorreto de cinturão, talabarte ou pontos de ancoragem improvisados.',
        solucao: 'Treinamento prático de NR-35 com montagem, inspeção de EPIs e técnicas de resgate.',
      },
      {
        dor: 'Paralisações de obra ou serviços terceirizados por falta de documentação SST.',
        solucao: 'Liberação documental rápida e conformidade total com PGR e eSocial.',
      },
    ],
    frentesAtuacao: [
      {
        titulo: 'Treinamento Prático NR-35',
        desc: 'Prática real em estrutura de andaime, linha de vida, trava-quedas e nós/ancoragens.',
      },
      {
        titulo: 'Acompanhamento em Obra',
        desc: 'Visitas técnicas preventivas para validar montagem e condições seguras de trabalho.',
      },
      {
        titulo: 'APR e Permissão de Trabalho',
        desc: 'Documentação técnica para liberação segura de atividades internas e terceirizadas.',
      },
      {
        titulo: 'Complemento NR-33 e NR-23',
        desc: 'Integração com treinamentos de Espaço Confinado (NR-33) e Combate a Incêndio (NR-23).',
      },
    ],
    espacosImagem: [
      {
        id: 'nr35-andaime',
        src: '/images/sst-altura.jpg',
        legenda: 'Treinamento prático de Trabalho em Altura (NR-35) em andaime.',
        proporcao: 'aspect-[4/3]',
      },
      {
        id: 'nr35-obra',
        src: '/images/sst-incendio.jpg',
        legenda: 'Treinamento prático complementar e atuação em campo.',
        proporcao: 'aspect-[4/3]',
      },
    ],
  },

  // APLICATIVOS E SISTEMAS (SOLUÇÃO STACK)
  aplicativos: {
    badge: 'DESENVOLVIMENTO DE SOFTWARE',
    titulo: 'Aplicativos e sistemas personalizados para sua empresa',
    subtitulo:
      'Desenvolvemos soluções digitais sob medida para automatizar processos, reduzir tarefas manuais e melhorar o controle operacional e gerencial da sua empresa.',
    entregas: [
      {
        titulo: 'Aplicativos Mobile',
        desc: 'Aplicativos personalizados para Android e iOS, facilitando o acesso às informações e operações.',
      },
      {
        titulo: 'Sistemas Web',
        desc: 'Plataformas online para gerenciamento de processos, cadastros, operações e informações empresariais.',
      },
      {
        titulo: 'Dashboards e Indicadores',
        desc: 'Painéis de controle para acompanhar resultados, indicadores e informações em tempo real.',
      },
      {
        titulo: 'Automação de Processos',
        desc: 'Digitalização de atividades manuais, integração de sistemas e otimização de fluxos de trabalho.',
      },
    ],
    casosReais: [
      {
        titulo: 'Sistema de Ordem de Serviço',
        desc: 'Controle de solicitações, acompanhamento de serviços e gerenciamento das atividades.',
      },
      {
        titulo: 'Gestão de Treinamentos',
        desc: 'Organização de treinamentos, controle de participantes e acompanhamento de registros.',
      },
      {
        titulo: 'Sistema de Controle Gerencial',
        desc: 'Acompanhamento de indicadores, metas, custos e visão consolidada para tomada de decisão gerencial.',
      },
    ],
    espacosImagem: [
      {
        id: 'apps-sistema-web',
        src: '/images/app-mockup.png',
        legenda: 'Sistema Web e Aplicativo Mobile desenvolvidos pela The Best.',
        proporcao: 'aspect-video',
      },
      {
        id: 'apps-dashboard',
        src: '/images/app-tela-os.png',
        legenda: 'Tela de controle operacional e gestão gerencial.',
        proporcao: 'aspect-video',
      },
    ],
  },

  // CASES DE SUCESSO
  projetos: {
    badge: 'CASOS REAIS E EXPERIÊNCIA EM CAMPO',
    titulo: 'Cases de Sucesso: segurança normativa, campo, C++ e 3D',
    subtitulo:
      'Conheça como atuamos na prática dentro de indústrias, obras, agronegócio e operações técnicas — unindo engenharia, monitoramento embarcado, visualização 3D e software sob medida.',
    casos: [
      {
        categoria: 'NR-12 • MÁQUINAS E EQUIPAMENTOS',
        titulo: 'Adequação completa em indústria do segmento de cabos',
        problema:
          'Máquinas expostas com partes móveis e risco de aprisionamento sem enclausuramento normativo.',
        solucao:
          'Diagnóstico técnico, instalação de grades de proteção perimetral, sensores de intertravamento, adequação elétrica e laudos.',
        resultado: 'Operação 100% dentro da NR-12 com fluidez produtiva mantida.',
      },
      {
        categoria: 'SST • REALIDADE VIRTUAL (VR)',
        titulo: 'Treinamentos técnicos com simulação imersiva',
        problema:
          'Baixo engajamento em treinamentos tradicionais apenas teóricos para riscos críticos.',
        solucao:
          'Aplicação de óculos de Realidade Virtual (VR) nas capacitações de Empilhadeiras (NR-11), Altura (NR-35), Espaço Confinado (NR-33) e Incêndio (NR-23).',
        resultado: 'Maior retenção prática dos procedimentos de segurança antes da operação real.',
      },
      {
        categoria: 'AGRONEGÓCIO • C++ & TELEMETRIA',
        titulo: 'Central de Monitoramento Ambiental do Agronegócio (C++)',
        problema:
          'Dificuldade de acompanhar variáveis ambientais críticas do cultivo em tempo real com resposta automatizada.',
        solucao:
          'Desenvolvimento em C++ para leitura de sensores de temperatura, umidade, luminosidade, umidade do substrato, condutividade elétrica e pH, com acionamento automatizado de ventilação/resfriamento.',
        resultado: 'Monitoramento contínuo e maior controle ambiental para estabilidade da produção.',
      },
      {
        categoria: 'VISUALIZAÇÃO 3D • 3XD',
        titulo: 'Projeto e apresentação tridimensional 3XD',
        problema:
          'Limitações na leitura de plantas e layouts complexos apenas por desenhos técnicos tradicionais.',
        solucao:
          'Modelagem e apresentação visual em 3XD para validar espaços, equipamentos e fluxos operacionais antes da execução.',
        resultado: 'Comunicação técnica mais clara e redução de ajustes tardios em campo.',
      },
      {
        categoria: 'OBRAS & INTEGRAÇÃO • SST',
        titulo: 'Visitas técnicas, SIPAT e prevenção em campo',
        problema:
          'Necessidade de alinhar equipes próprias e terceirizadas às exigências de PGR, APR, PT e CIPA.',
        solucao:
          'Integrações de segurança in loco, palestras de conscientização e acompanhamento técnico contínuo.',
        resultado: 'Redução de não conformidades e cultura preventiva ativa no canteiro e na fábrica.',
      },
      {
        categoria: 'APPS & SISTEMAS • TECNOLOGIA',
        titulo: 'Sistemas personalizados de Ordem de Serviço, Treinamentos e Controle Gerencial',
        problema:
          'Controles manuais em papel e planilhas que atrasavam o atendimento e a visão gerencial.',
        solucao:
          'Desenvolvimento de aplicativos mobile e sistemas web com dashboards em tempo real e controle por perfil.',
        resultado: 'Rastreabilidade total das demandas e decisões rápidas baseadas em dados.',
      },
    ],
    espacosImagem: [
      {
        id: 'proj-nr12-antes-depois',
        src: '/images/proj-nr12-cabo.jpg',
        legenda: 'Comparativo Antes & Depois — Adequação NR-12 (Indústria de Cabos).',
        proporcao: 'aspect-video',
      },
      {
        id: 'proj-treinamento-vr',
        src: '/images/proj-treinamento.jpg',
        legenda: 'Treinamento técnico com Realidade Virtual The Best.',
        proporcao: 'aspect-video',
      },
      {
        id: 'proj-agro-cpp',
        src: '/images/proj-agro-cpp.jpg',
        legenda: 'Central de Monitoramento Ambiental do Agronegócio (C++) e sensores em operação.',
        proporcao: 'aspect-video',
      },
      {
        id: 'proj-3xd',
        src: '/images/proj-3xd.jpg',
        legenda: 'Visualização e apresentação técnica em 3XD.',
        proporcao: 'aspect-video',
      },
      {
        id: 'proj-campo-incendio',
        src: '/images/sst-incendio.jpg',
        legenda: 'Treinamento prático de Combate a Incêndio e Equipe em Campo.',
        proporcao: 'aspect-video',
      },
      {
        id: 'proj-app-dashboard',
        src: '/images/proj-tech.png',
        legenda: 'Sistema Web, Controle Gerencial e Aplicativo Mobile entregues pela The Best.',
        proporcao: 'aspect-video',
      },
    ],
  },

  // GÊMEOS DIGITAIS
  gemeosDigitais: {
    badge: 'INDÚSTRIA 4.0 E VISUALIZAÇÃO 3D',
    titulo: 'Gêmeos Digitais e simulações 3D para projetos industriais',
    subtitulo:
      'Transformamos projetos técnicos e ambientes industriais em representações digitais tridimensionais, permitindo visualizar estruturas, equipamentos e processos antes da execução.',
    comparativo: {
      tradicional2D: [
        'Visualização limitada por desenhos técnicos bidimensionais.',
        'Maior dificuldade para compreender espaços e dimensões.',
        'Necessidade de interpretar diferentes plantas e documentos.',
        'Identificação de possíveis interferências mais complexa.',
      ],
      comGemeo3D: [
        'Visualização tridimensional dos ambientes e equipamentos.',
        'Melhor compreensão espacial dos projetos.',
        'Apresentação visual integrada das estruturas.',
        'Facilidade para identificar possíveis interferências.',
      ],
    },
    entregas: [
      {
        titulo: 'Modelagem 3D',
        desc: 'Representação tridimensional de máquinas, equipamentos e estruturas industriais.',
      },
      {
        titulo: 'Gêmeos Digitais',
        desc: 'Representações digitais de ambientes e ativos físicos para visualização e análise.',
      },
      {
        titulo: 'Vídeos Técnicos',
        desc: 'Animações e apresentações técnicas para demonstrar projetos e processos industriais.',
      },
      {
        titulo: 'Simulações Visuais',
        desc: 'Representação de cenários, processos e operações para facilitar o planejamento.',
      },
    ],
    espacosImagem: [
      {
        id: 'gemeos-modelagem',
        src: '/images/modelagem.jpg',
        legenda: 'Modelagem tridimensional de ambiente industrial.',
        proporcao: 'aspect-video',
      },
      {
        id: 'gemeos-projeto',
        src: '/images/gd-planta-3d.jpg',
        legenda: 'Projeto industrial apresentado em ambiente 3D e Realidade Virtual.',
        proporcao: 'aspect-video',
      },
    ],
  },

  // PROJETOS
  projetos: {
    badge: 'CASOS REAIS E EXPERIÊNCIA EM CAMPO',
    titulo: 'Projetos entregues: segurança normativa, campo e tecnologia',
    subtitulo:
      'Conheça como atuamos na prática dentro de indústrias, obras e operações comerciais — unindo engenharia, treinamentos com Realidade Virtual e software sob medida.',
    casos: [
      {
        categoria: 'NR-12 • MÁQUINAS E EQUIPAMENTOS',
        titulo: 'Adequação completa em indústria do segmento de cabos',
        problema: 'Máquinas expostas com partes móveis e risco de aprisionamento sem enclausuramento normativo.',
        solucao: 'Diagnóstico técnico, instalação de grades de proteção perimetral, sensores de intertravamento, adequação elétrica e laudos.',
        resultado: 'Operação 100% dentro da NR-12 com fluidez produtiva mantida.',
      },
      {
        categoria: 'SST • REALIDADE VIRTUAL (VR)',
        titulo: 'Treinamentos técnicos com simulação imersiva',
        problema: 'Baixo engajamento em treinamentos tradicionais apenas teóricos para riscos críticos.',
        solucao: 'Aplicação de óculos de Realidade Virtual (VR) nas capacitações de Empilhadeiras (NR-11), Altura (NR-35), Espaço Confinado (NR-33) e Incêndio (NR-23).',
        resultado: 'Maior retenção prática dos procedimentos de segurança antes da operação real.',
      },
      {
        categoria: 'OBRAS & INTEGRAÇÃO • SST',
        titulo: 'Visitas técnicas, SIPAT e prevenção em campo',
        problema: 'Necessidade de alinhar equipes próprias e terceirizadas às exigências de PGR, APR, PT e CIPA.',
        solucao: 'Integrações de segurança in loco, palestras de conscientização (como Novembro Azul) e acompanhamento técnico contínuo.',
        resultado: 'Redução de não conformidades e cultura preventiva ativa no canteiro e na fábrica.',
      },
      {
        categoria: 'APPS & SISTEMAS • TECNOLOGIA',
        titulo: 'Sistemas personalizados de Ordem de Serviço, Treinamentos e PDV',
        problema: 'Controles manuais em papel e planilhas que atrasavam o atendimento e a gestão.',
        solucao: 'Desenvolvimento de aplicativos mobile e sistemas web com dashboards em tempo real e controle por perfil.',
        resultado: 'Rastreabilidade total das demandas e decisões rápidas baseadas em dados.',
      },
    ],
    espacosImagem: [
      {
        id: 'proj-nr12-antes-depois',
        src: '/images/proj-nr12-cabo.jpg',
        legenda: 'Comparativo Antes & Depois — Adequação NR-12 (Indústria de Cabos).',
        proporcao: 'aspect-video',
      },
      {
        id: 'proj-treinamento-vr',
        src: '/images/proj-treinamento.jpg',
        legenda: 'Treinamento técnico com Realidade Virtual The Best.',
        proporcao: 'aspect-video',
      },
      {
        id: 'proj-campo-incendio',
        src: '/images/sst-incendio.jpg',
        legenda: 'Treinamento prático de Combate a Incêndio e Equipe em Campo.',
        proporcao: 'aspect-video',
      },
      {
        id: 'proj-app-dashboard',
        src: '/images/proj-tech.png',
        legenda: 'Sistema Web e Aplicativo Mobile entregues pela The Best.',
        proporcao: 'aspect-video',
      },
    ],
  },
};
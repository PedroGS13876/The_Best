export const NAV_LINKS = [
  { label: 'Início', path: '/' },
  { label: 'NR-1 & Psicossocial', path: '/nr-1' },
  { label: 'NR-12 & Máquinas', path: '/nr-12' },
  { label: 'SST & Treinamentos', path: '/sst' },
  { label: 'Apps & Sistemas', path: '/aplicativos' },
  { label: 'Gêmeos Digitais', path: '/gemeos-digitais' },
  { label: 'Simulações', path: '/simulacoes' },
  { label: 'Projetos', path: '/projetos' },
  { label: 'Sobre', path: '/sobre' },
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
        legenda: 'Espaço para foto: Capacitação sobre riscos psicossociais.',
        proporcao: 'aspect-video',
      },
      {
        id: 'nr1-indicadores',
        legenda: 'Espaço para imagem: Painel de acompanhamento de indicadores.',
        proporcao: 'aspect-video',
      },
    ],
  },

  // NR-11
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
      { titulo: 'NR-11 Empilhadeiras', desc: 'Formação e reciclagem prática de operação, estabilidade, checklist diário e direção defensiva.' },
      { titulo: 'NR-11 Talhas e Pontes', desc: 'Içamento seguro de cargas, amarração, limites de capacidade e prevenção de quedas.' },
      { titulo: 'Simulação em Realidade Virtual', desc: 'Treinamento imersivo com óculos VR para vivenciar situações críticas sem risco físico.' },
      { titulo: 'Documentação e Liberação', desc: 'Emissão de APR, PT, procedimentos operacionais e laudos de inspeção.' },
    ],
    espacosImagem: [
      { id: 'nr11-empilhadeira', legenda: 'Espaço para foto: Aula prática de operação e reciclagem de Empilhadeiras (NR-11)', proporcao: 'aspect-[4/3]' },
      { id: 'nr11-vr', legenda: 'Espaço para foto: Operador em treinamento imersivo com Óculos VR na empilhadeira', proporcao: 'aspect-[4/3]' },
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
        legenda: 'Espaço para foto: Proteções físicas e adequação de máquinas conforme NR-12.',
        proporcao: 'aspect-[4/3]',
      },
      {
        id: 'nr12-sistema-seguranca',
        legenda: 'Espaço para foto: Sistemas de segurança, sensores e dispositivos de proteção.',
        proporcao: 'aspect-[4/3]',
      },
    ],
  },

  // NR-35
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
      { titulo: 'Treinamento Prático NR-35', desc: 'Prática real em estrutura de andaime, linha de vida, trava-quedas e nós/ancoragens.' },
      { titulo: 'Acompanhamento em Obra', desc: 'Visitas técnicas preventivas para validar montagem e condições seguras de trabalho.' },
      { titulo: 'APR e Permissão de Trabalho', desc: 'Documentação técnica para liberação segura de atividades internas e terceirizadas.' },
      { titulo: 'Complemento NR-33 e NR-23', desc: 'Integração com treinamentos de Espaço Confinado (NR-33) e Combate a Incêndio (NR-23).' },
    ],
    espacosImagem: [
      { id: 'nr35-andaime', legenda: 'Espaço para foto: Treinamento prático de Trabalho em Altura (NR-35) em andaime', proporcao: 'aspect-[4/3]' },
      { id: 'nr35-obra', legenda: 'Espaço para foto: Visita técnica e integração de segurança em obra', proporcao: 'aspect-[4/3]' },
    ],
  },

  // APLICATIVOS E SISTEMAS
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
        titulo: 'Sistema PDV',
        desc: 'Controle de vendas, produtos e operações comerciais.',
      },
    ],

    espacosImagem: [
      {
        id: 'apps-sistema-web',
        legenda: 'Espaço para imagem: Sistema Web desenvolvido pela The Best.',
        proporcao: 'aspect-video',
      },
      {
        id: 'apps-dashboard',
        legenda: 'Espaço para imagem: Dashboard de gestão e indicadores.',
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
        legenda: 'Espaço para imagem: Modelagem tridimensional de ambiente industrial.',
        proporcao: 'aspect-video',
      },
      {
        id: 'gemeos-projeto',
        legenda: 'Espaço para imagem: Projeto industrial apresentado em ambiente 3D.',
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
      { id: 'proj-nr12-antes-depois', legenda: 'Espaço para foto: Comparativo Antes & Depois — Adequação NR-12 (Indústria de Cabos)', proporcao: 'aspect-video' },
      { id: 'proj-treinamento-vr', legenda: 'Espaço para foto: Treinamento técnico com Realidade Virtual The Best', proporcao: 'aspect-video' },
      { id: 'proj-campo-incendio', legenda: 'Espaço para foto: Treinamento prático de Combate a Incêndio e Equipe em Campo', proporcao: 'aspect-video' },
      { id: 'proj-app-dashboard', legenda: 'Espaço para print: Sistema Web e Aplicativo Mobile entregues pela The Best', proporcao: 'aspect-video' },
    ],
  },
};
import type {
  IArchitectureLayer,
  IEngineeringMetrics,
  IProjectVersion,
  ISkillPillar,
  ITradeOffRow,
} from '../types/about.types';

export function getAboutProjectData() {
  const architectureLayers: IArchitectureLayer[] = [
    {
      name: 'UI & Design System',
      detail: 'React 19 + Tailwind Tokens',
      accentClass: 'text-primary',
    },
    {
      name: 'State & Persistence',
      detail: 'Hooks + LocalStorage',
      accentClass: 'text-secondary',
    },
    {
      name: 'Data & Integration',
      detail: 'PokéAPI REST v2',
      accentClass: 'text-tertiary',
    },
  ];

  const projectVersions: IProjectVersion[] = [
    {
      version: 'v1.0',
      badge: 'INÍCIO DA JORNADA',
      title: 'Angular (v13/14)',
      period: 'Primeiros passos com frameworks',
      description:
        'Uma das minhas primeiras aventuras aprendendo a programar e estruturar aplicações SPA, explorando componentes, serviços e consumo inicial da PokéAPI com Angular.',
      stack: ['Angular 12', 'TypeScript', 'RxJS / Services'],
      url: 'https://pokepage-iota.vercel.app/', // Substitua pela URL real da v1
      isCurrent: false,
    },
    {
      version: 'v2.0',
      badge: 'FUNDAMENTOS DA WEB',
      title: 'HTML, CSS & JS Puro',
      period: 'Domínio sem abstrações',
      description:
        'Versão construída 100% sem frameworks para consolidar manipulação direta do DOM, requisições assíncronas nativas, responsividade e organização sem muletas de biblioteca.',
      stack: ['HTML5', 'CSS3', 'Vanilla JavaScript'],
      url: 'https://aledguedes.github.io/pokepage-v2/', // Substitua pela URL real da v2
      isCurrent: false,
    },
    {
      version: 'v3.0',
      badge: 'VERSÃO ATUAL',
      title: 'React 19 + TypeScript',
      period: 'Revisão e expansão de stack',
      description:
        'Releitura completa focada em arquitetura limpa, hooks customizados, tipagem estrita, design tokens e estudo aprofundado do ecossistema moderno do React 19.',
      stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'React Router'],
      url: null,
      isCurrent: true,
    },
  ];

  const engineeringMetrics: IEngineeringMetrics[] = [
    {
      icon: 'architecture',
      iconBg: 'bg-primary-fixed',
      iconColor: 'text-primary',
      value: 'React 19',
      valueColor: 'text-on-surface',
      title: 'Stack Atualizada',
      description: 'Código escrito manualmente com tipagem estrita em TypeScript',
    },
    {
      icon: 'history_edu',
      iconBg: 'bg-secondary-fixed',
      iconColor: 'text-secondary',
      value: '3 Versões',
      valueColor: 'text-on-surface',
      title: 'Evolução Contínua',
      description: 'De Angular e Vanilla JS até a arquitetura atual em React',
    },
    {
      icon: 'bolt',
      iconBg: 'bg-tertiary-fixed',
      iconColor: 'text-tertiary',
      value: 'Sob Demanda',
      valueColor: 'text-on-surface',
      title: 'Paginação & Filtros',
      description: 'Busca por nome/ID e filtragem reativa por geração e tipo',
    },
    {
      icon: 'devices',
      iconBg: 'bg-surface-container-high',
      iconColor: 'text-on-surface',
      value: 'Fluid UI',
      valueColor: 'text-primary',
      title: 'Mobile First',
      description: 'Layout responsivo adaptado para desktop, tablet e mobile',
    },
  ];

  const engineeringHighlights: string[] = [
    'Separação clara entre camada de consumo da PokéAPI, hooks de estado e apresentação visual.',
    'Persistência de favoritos no navegador sem exigir autenticação ou backend próprio.',
    'Tratamento de estados vazios, termos de busca e navegação contínua entre Pokémon.',
  ];

  const skillPillars: ISkillPillar[] = [
    {
      icon: 'search',
      iconBox: 'bg-primary-container/10 text-primary',
      badgeClass: 'bg-primary-fixed/60 text-primary',
      skillLabel: 'Busca, filtro e teclado',
      title: 'Busca & Autocomplete Interativo',
      description:
        'Campo de busca com filtragem por nome ou número de Pokédex, navegação por teclado e limpeza rápida para acelerar a descoberta.',
    },
    {
      icon: 'tune',
      iconBox: 'bg-secondary-container/10 text-secondary',
      badgeClass: 'bg-secondary-fixed/60 text-secondary',
      skillLabel: 'Estado reativo e filtros',
      title: 'Exploração por Gerações e Tipos',
      description:
        'Organização das regiões e tipos elementais com atualização reativa da grade e feedback visual do contexto ativo.',
    },
    {
      icon: 'monitoring',
      iconBox: 'bg-tertiary-container/10 text-tertiary',
      badgeClass: 'bg-tertiary-fixed/60 text-tertiary',
      skillLabel: 'Mapeamento de dados da API',
      title: 'Leitura de Atributos & Detalhes',
      description:
        'Apresentação estruturada de informações de cada espécie e Pokémon, transformando dados brutos da API em leitura clara.',
    },
    {
      icon: 'account_tree',
      iconBox: 'bg-surface-container-high text-on-surface',
      badgeClass: 'bg-surface-container text-on-surface',
      skillLabel: 'Rotas e contexto de sessão',
      title: 'Fluxo de Navegação Contextual',
      description:
        'Transição fluida entre listagem, busca e página de detalhes preservando contexto de navegação anterior e próximo.',
    },
    {
      icon: 'bookmark',
      iconBox: 'bg-primary-fixed text-primary',
      badgeClass: 'bg-primary-fixed/60 text-primary',
      skillLabel: 'Persistência em localStorage',
      title: 'Curadoria Local de Favoritos',
      description:
        'Gerenciamento de coleção pessoal com sincronização em localStorage, estatísticas da seleção e ações de remoção.',
    },
    {
      icon: 'palette',
      iconBox: 'bg-secondary-fixed text-secondary',
      badgeClass: 'bg-secondary-fixed/60 text-secondary',
      skillLabel: 'Tokens e UI responsiva',
      title: 'Design System & Consistência Visual',
      description:
        'Uso de tokens de cor, espaçamento, tipografia e elevação por sombras para manter coerência em todas as rotas.',
    },
  ];

  const tradeOffRows: ITradeOffRow[] = [
    {
      area: 'Arquitetura de Dados',
      challenge: 'Dados espalhados em endpoints distintos de lista, espécie e detalhes',
      solution: 'Normalização de IDs, nomes e tipos para consumo previsível na UI',
      highlight: 'Desacoplamento',
    },
    {
      area: 'Performance em Listas',
      challenge: 'Evitar renderizações pesadas e exibir grandes coleções de uma só vez',
      solution: 'Paginação por lote e filtragem local derivada com useMemo',
      highlight: 'Fluidez',
    },
    {
      area: 'Estado do Usuário',
      challenge: 'Manter favoritos e preferências ao recarregar ou trocar de rota',
      solution: 'Hook dedicado encapsulando leitura/escrita segura no storage',
      highlight: 'Resiliência',
    },
    {
      area: 'Componentização',
      challenge: 'Evitar duplicação de cards, barras de busca e estados vazios',
      solution: 'Componentes parametrizáveis via props com comportamento consistente',
      highlight: 'Manutenibilidade',
    },
    {
      area: 'Responsividade & A11y',
      challenge: 'Manter legibilidade, contraste e navegação acessível em telas menores',
      solution: 'Grids adaptáveis, roles semânticos e estados claros de foco/feedback',
      highlight: 'Acessibilidade',
    },
  ];

  const apiSamplePayload: string = `{
  "id": 25,
  "name": "pikachu",
  "height": 4,
  "weight": 60,
  "types": [
    { "slot": 1, "type": { "name": "electric" } }
  ],
  "stats": [
    { "base_stat": 35, "stat": { "name": "hp" } },
    { "base_stat": 55, "stat": { "name": "attack" } },
    { "base_stat": 90, "stat": { "name": "speed" } }
  ],
  "sprites": {
    "other": {
      "official-artwork": { "front_default": "..." }
    }
  }
}`;

  return {
    architectureLayers,
    projectVersions,
    engineeringMetrics,
    engineeringHighlights,
    skillPillars,
    tradeOffRows,
    apiSamplePayload,
  };
}

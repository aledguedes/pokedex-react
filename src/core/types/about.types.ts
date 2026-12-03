export interface IArchitectureLayer {
  name: string;
  detail: string;
  accentClass: string;
}

export interface IProjectVersion {
  version: string;
  badge: string;
  title: string;
  period: string;
  description: string;
  stack: string[];
  url: null | string;
  isCurrent: boolean;
}

export interface IEngineeringMetrics {
  icon: string;
  iconBg: string;
  iconColor: string;
  value: string;
  valueColor: string;
  title: string;
  description: string;
}

export interface ISkillPillar {
  icon: string;
  iconBox: string;
  badgeClass: string;
  skillLabel: string;
  title: string;
  description: string;
}

export interface ITradeOffRow {
  area: string;
  challenge: string;
  solution: string;
  highlight: string;
}

export interface IApiSamplePayload {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: {
    slot: number;
    type: {
      name: string;
    };
  }[];
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
  sprites: {
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
}

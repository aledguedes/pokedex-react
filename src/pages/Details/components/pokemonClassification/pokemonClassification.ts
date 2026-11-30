import type { PokemonDetail } from '../../../../core/types/pokemonDetail.types';

type Classification = {
  title: string;
  description: string;
  color: string;
  icon: string;
};

export function getPokemonClassification(statistics: PokemonDetail['statistics']): Classification {
  const total = statistics.reduce(
    (sum: number, stat: { name: string; value: number }) => sum + stat.value,
    0,
  );

  const strongestStat = [...statistics].sort((a, b) => b.value - a.value)[0];

  const profiles: Record<string, string> = {
    Ataque: 'Physical Sweeper',
    'Ataque Especial': 'Special Sweeper',
    Velocidade: 'Fast Sweeper',
    Defesa: 'Physical Wall',
    'Defesa Especial': 'Special Wall',
    HP: 'Tank',
  };

  const profile = profiles[strongestStat.name] ?? 'Balanced';

  let level: string;
  let color: string;
  let icon: string;

  if (total >= 600) {
    level = 'Lendário';
    color = 'text-purple-600';
    icon = 'workspace_premium';
  } else if (total >= 500) {
    level = 'Muito Alta';
    color = 'text-emerald-600';
    icon = 'verified';
  } else if (total >= 400) {
    level = 'Alta';
    color = 'text-blue-600';
    icon = 'trending_up';
  } else if (total >= 300) {
    level = 'Média';
    color = 'text-yellow-600';
    icon = 'trending_flat';
  } else {
    level = 'Baixa';
    color = 'text-red-600';
    icon = 'trending_down';
  }

  return {
    title: `Classificação Competitiva: ${profile}`,
    description: `BST ${total} / Média ${level}`,
    color,
    icon,
  };
}

import type { PokemonSummary } from '../types/pokemon-summary.types';
import { pokemonTypeTranslations } from './pokemon-translations';

export const SVG_CIRCUMFERENCE_SCALE = 100;

export interface TypeStat {
  key: string;
  label: string;
  count: number;
  percentage: number;
  offset: number;
  color: string;
}

const TYPE_COLOR_MAP: Record<string, string> = {
  normal: '#94a3b8',
  fire: '#dd3107',
  fogo: '#dd3107',
  water: '#0072e4',
  água: '#0072e4',
  electric: '#eab308',
  elétrico: '#eab308',
  grass: '#2e7d32',
  planta: '#2e7d32',
  ice: '#06b6d4',
  gelo: '#06b6d4',
  fighting: '#893806',
  lutador: '#893806',
  poison: '#9b59b6',
  veneno: '#9b59b6',
  venenoso: '#9b59b6',
  ground: '#d97706',
  terrestre: '#d97706',
  flying: '#0058be',
  voador: '#0058be',
  psychic: '#ec4899',
  psíquico: '#ec4899',
  bug: '#65a30d',
  inseto: '#65a30d',
  rock: '#78716c',
  pedra: '#78716c',
  ghost: '#5e2b6e',
  fantasma: '#5e2b6e',
  dragon: '#4f46e5',
  dragão: '#4f46e5',
  dark: '#334155',
  sombrio: '#334155',
  steel: '#64748b',
  aço: '#64748b',
  fairy: '#f472b6',
  fada: '#f472b6',
};

export function getTypeStyle(rawType: string): { label: string; color: string } {
  const normalized = rawType.toLowerCase().trim();
  const label = pokemonTypeTranslations[normalized] ?? rawType;
  const color = TYPE_COLOR_MAP[normalized] ?? '#916f68';

  return { label, color };
}

export function computeFavoriteTypeStats(favorites: PokemonSummary[]): TypeStat[] {
  if (favorites.length === 0) return [];

  const counts = new Map<string, { label: string; count: number; color: string }>();

  for (const pokemon of favorites) {
    const types = Array.isArray(pokemon.types)
      ? pokemon.types.map((t: unknown) =>
          typeof t === 'string'
            ? t
            : ((t as { type?: { name?: string }; name?: string })?.type?.name ??
              (t as { name?: string })?.name ??
              ''),
        )
      : [];

    const validTypes = types.filter(Boolean);
    const targetTypes = validTypes.length > 0 ? validTypes : ['Outros'];

    for (const rawType of targetTypes) {
      const { label, color } = getTypeStyle(rawType);
      const key = label.toLowerCase();
      const existing = counts.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        counts.set(key, { label, count: 1, color });
      }
    }
  }

  const totalWeight = Array.from(counts.values()).reduce((acc, item) => acc + item.count, 0);

  const sortedStats = Array.from(counts.entries())
    .map(([, item]) => ({
      label: item.label,
      count: item.count,
      percentage: totalWeight > 0 ? Math.round((item.count / totalWeight) * 100) : 0,
      color: item.color,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 4);

  return sortedStats.reduce<TypeStat[]>((acc, item, index) => {
    const offset = acc.reduce((sum, prev) => sum + prev.percentage, 0);
    acc.push({
      key: `${item.label.toLowerCase()}-${index}`,
      label: item.label,
      count: item.count,
      percentage: item.percentage,
      offset,
      color: item.color,
    });
    return acc;
  }, []);
}

import type { PokemonSummary } from '../types/pokemon-summary.types';
import type { Pokemon } from '../types/pokemon.types';

const TYPE_BADGE_CLASSES: Record<string, string> = {
  grass: 'bg-tertiary-fixed text-on-tertiary-fixed',
  fire: 'bg-error-fixed text-on-error-fixed',
  water: 'bg-primary-fixed text-on-primary-fixed',
  electric: 'bg-yellow-300 text-yellow-950',
  ice: 'bg-cyan-200 text-cyan-950',
  fighting: 'bg-orange-300 text-orange-950',
  poison: 'bg-purple-300 text-purple-950',
  ground: 'bg-amber-300 text-amber-950',
  flying: 'bg-indigo-200 text-indigo-950',
  psychic: 'bg-pink-300 text-pink-950',
  bug: 'bg-lime-300 text-lime-950',
  rock: 'bg-stone-300 text-stone-950',
  ghost: 'bg-violet-300 text-violet-950',
  dragon: 'bg-indigo-400 text-indigo-950',
  dark: 'bg-gray-700 text-gray-100',
  steel: 'bg-slate-300 text-slate-950',
  fairy: 'bg-pink-200 text-pink-950',
  normal: 'bg-gray-200 text-gray-800',
};

export function getPokemonTypeBadgeClass(type: string): string {
  return TYPE_BADGE_CLASSES[type] ?? 'bg-secondary-fixed text-on-secondary-fixed';
}

export function summaryPokemonList(data: Pokemon[]): PokemonSummary[] {
  return data.map((pokemon) => ({
    id: pokemon.id.toString(),
    name: pokemon.name,
    image: pokemon.sprites.front_default ?? '',
    types: pokemon.types.map((item) => ({
      ...item,
      color: getPokemonTypeBadgeClass(item.type.name),
    })),
  }));
}

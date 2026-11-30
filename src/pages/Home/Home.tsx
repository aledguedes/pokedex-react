import { useEffect, useState } from 'react';

import { Cards } from '../../components/Cards/Cards';
import { HomeHeader } from '../../components/HomeHeader/HomeHeader';
import { PokeFilters } from '../../components/PokeFilters/PokeFilters';

import { getPokemonDetails } from '../../services/pokemons';

// import type { Pokemon } from '../../core/types/pokemon.types';
import { CardSkeleton } from '../../components/CardSkeleton/CardSkeleton';
import type { PokemonSummary, PokemonSummaryType } from '../../core/types/pokemon-summary.types';

export function Component() {
  const [pokemons, setPokemons] = useState<PokemonSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const switchColor = (type: string) => {
    switch (type) {
      case 'grass':
        return 'bg-tertiary-fixed text-on-tertiary-fixed';

      case 'fire':
        return 'bg-error-fixed text-on-error-fixed';

      case 'water':
        return 'bg-primary-fixed text-on-primary-fixed';

      case 'electric':
        return 'bg-yellow-300 text-yellow-950';

      case 'ice':
        return 'bg-cyan-200 text-cyan-950';

      case 'fighting':
        return 'bg-orange-300 text-orange-950';

      case 'poison':
        return 'bg-purple-300 text-purple-950';

      case 'ground':
        return 'bg-amber-300 text-amber-950';

      case 'flying':
        return 'bg-indigo-200 text-indigo-950';

      case 'psychic':
        return 'bg-pink-300 text-pink-950';

      case 'bug':
        return 'bg-lime-300 text-lime-950';

      case 'rock':
        return 'bg-stone-300 text-stone-950';

      case 'ghost':
        return 'bg-violet-300 text-violet-950';

      case 'dragon':
        return 'bg-indigo-400 text-indigo-950';

      case 'dark':
        return 'bg-gray-700 text-gray-100';

      case 'steel':
        return 'bg-slate-300 text-slate-950';

      case 'fairy':
        return 'bg-pink-200 text-pink-950';

      case 'normal':
        return 'bg-gray-200 text-gray-800';

      default:
        return 'bg-secondary-fixed text-on-secondary-fixed';
    }
  };

  useEffect(() => {
    const controller = new AbortController();

    async function listPokemons() {
      try {
        setLoading(true);
        const response = await getPokemonDetails(20, 1);
        const result = response.results.map((pokemon) => ({
          id: pokemon.id.toString(),
          name: pokemon.name,
          image: pokemon.sprites.front_default,
          types: pokemon.types.map((item: PokemonSummaryType) => ({
            ...item,
            color: switchColor(item.type.name),
          })),
        }));
        setPokemons(result);
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return;
        }
        setError('Não foi possível carregar os Pokémon.');
      } finally {
        if (!controller.signal.aborted) {
          setTimeout(() => {
            setLoading(false);
          }, 500);
        }
      }
    }
    listPokemons();
    return () => controller.abort();
  }, []);

  return (
    <>
      <HomeHeader />
      <PokeFilters />

      {loading && <p>Carregando Pokémon...</p>}

      {error && <p>{error}</p>}

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 20 }).map((_, index) => (
            <CardSkeleton key={index} />
          ))}
        </div>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {pokemons.map((pokemon) => (
            <Cards key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>
      )}
    </>
  );
}

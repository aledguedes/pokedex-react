import { useParams } from 'react-router';
import { useEffect, useState } from 'react';

import type { PokemonDetail as PokemonDetailType } from '../../core/types/pokemonDetail.types';

import { getPokemonById } from '../../core/services/pokemons';

import { PokemonDetailSkeleton } from './components/PokemonDetailSkeleton/PokemonDetailSkeleton';
import { PokemonDetailError } from './components/PokemonDetailError/PokemonDetailError';
import { PokemonDetail } from './components/PokeminDetail/PokeminDetail';

export function Component() {
  const { id } = useParams();

  const pokemonId = Number(id);
  const isValidId = id !== undefined && Number.isInteger(pokemonId) && pokemonId > 0;

  const [pokemon, setPokemon] = useState<PokemonDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isValidId) return;

    let isMounted = true;

    async function fetchPokemon() {
      try {
        setLoading(true);
        setError(null);

        const response = await getPokemonById(pokemonId);
        console.log(response);

        if (isMounted) {
          setPokemon(response);
        }
      } catch (err) {
        if (isMounted) {
          console.error(err);
          setPokemon(null);
          setError('Não foi possível carregar os dados do Pokémon.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchPokemon();

    return () => {
      isMounted = false;
    };
  }, [pokemonId, isValidId]);

  if (!isValidId) {
    return <PokemonDetailError message="Pokémon não encontrado." />;
  }

  if (loading) {
    return <PokemonDetailSkeleton />;
  }

  if (error || !pokemon) {
    return <PokemonDetailError message={error ?? 'Pokémon não encontrado.'} />;
  }

  return <PokemonDetail pokemon={pokemon} />;
}

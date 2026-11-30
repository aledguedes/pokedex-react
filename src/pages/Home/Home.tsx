import { useEffect, useState } from 'react';

import { Cards } from '../../components/Cards/Cards';
import { HomeHeader } from '../../components/HomeHeader/HomeHeader';
import { PokeFilters } from '../../components/PokeFilters/PokeFilters';

import {
  getAllPokemonTypeDetails,
  getPokemonDetails,
  getPokemonTypeDetailsPage,
} from '../../core/services/pokemons';

// import type { Pokemon } from '../../core/types/pokemon.types';
import { CardSkeleton } from '../../components/CardSkeleton/CardSkeleton';
import type { PokemonSummary } from '../../core/types/pokemon-summary.types';
import type { Pokemon } from '../../core/types/pokemon.types';
import {
  getTypesFilteredSaved,
  setTypesFilteredSaved,
} from '../../core/services/types-filtered-saved';

export function Component() {
  const [pokemons, setPokemons] = useState<PokemonSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  //PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 20;

  // FILTROS
  const initialFilters = {
    search: '',
    type: 'all',
    generation: 'all',
  };

  const [filters, setFilters] = useState(initialFilters);
  const [debouncedFilters, setDebouncedFilters] = useState(filters);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedFilters(filters);
    }, 300);

    return () => clearTimeout(handler);
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(() => {
      // Aqui você pode colocar a lógica que deve ser executada após o debounce
      setFilters(debouncedFilters);
    }, 500);

    return () => clearTimeout(timer);
  }, [debouncedFilters]);

  async function filteredTypePokemons(value: string) {
    setLoading(true);

    const cached = await getTypesFilteredSaved(value);
    if (cached) {
      setPokemons(cached.results);
      setCurrentPage(1);
      setTotalPages(cached.totalPages);
      setLoading(false);
      return;
    }

    try {
      // Busca o tipo na API e salva as referências no cache
      await getAllPokemonTypeDetails(value);

      // Busca os detalhes da primeira página
      const result = await getPokemonTypeDetailsPage(1, itemsPerPage);
      const summary = summaryPokemonList(result.results);
      const toFiltered: {
        count: number;
        next: string | null;
        previous: number | null;
        results: PokemonSummary[];
        totalPages: number;
        currentPage: number;
      } = {
        ...result,
        results: summary,
        next: null,
        previous: null,
        count: result.count,
        totalPages: result.totalPages,
        currentPage: result.currentPage,
      };

      setPokemons(summary);
      setTypesFilteredSaved(toFiltered, value);

      setCurrentPage(1);
      setTotalPages(result.totalPages);
    } catch {
      setError('Não foi possível carregar os Pokémon.');
    } finally {
      setLoading(false);
    }
  }

  async function handlePageChange(page: number) {
    setLoading(true);

    try {
      // Não consulta novamente o endpoint /type
      const result = await getPokemonTypeDetailsPage(page, itemsPerPage);

      const summary = summaryPokemonList(result.results);
      const toFiltered: {
        count: number;
        next: string | null;
        previous: number | null;
        results: PokemonSummary[];
        totalPages: number;
        currentPage: number;
      } = {
        ...result,
        results: summary,
        next: null,
        previous: null,
        count: result.count,
        totalPages: result.totalPages,
        currentPage: page,
      };

      setPokemons(summary);
      setTypesFilteredSaved(toFiltered, filters.type);

      setCurrentPage(page);
    } catch {
      setError('Não foi possível carregar os Pokémon.');
    } finally {
      setLoading(false);
    }
  }

  const handleFilterChange = (key: string, value: string) => {
    switch (key) {
      case 'type':
        setFilters((prev) => ({ ...prev, type: value }));

        if (value !== 'all') {
          filteredTypePokemons(value);
        }

        break;

      case 'generation':
        setFilters((prev) => ({ ...prev, generation: value }));
        break;

      case 'search':
        setFilters((prev) => ({ ...prev, search: value }));
        break;

      default:
        setFilters(initialFilters);
        break;
    }
  };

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

  function summaryPokemonList(data: Pokemon[]): PokemonSummary[] {
    return data.map((pokemon) => ({
      id: pokemon.id.toString(),
      name: pokemon.name,
      image: pokemon.sprites.front_default ?? '',
      types: pokemon.types.map((item) => ({
        ...item,
        color: switchColor(item.type.name),
      })),
    }));
  }

  useEffect(() => {
    const controller = new AbortController();

    async function listPokemons() {
      try {
        setLoading(true);
        const response = await getPokemonDetails(20, 1);
        setPokemons(summaryPokemonList(response.results));
        setTotalPages(Math.ceil(response.count / itemsPerPage));
        setCurrentPage(1);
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
      <PokeFilters filters={filters} onFilterChange={handleFilterChange} />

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
      <div className="flex justify-center items-center gap-4 mt-6">
        <button
          disabled={currentPage <= 1 || loading}
          onClick={() => handlePageChange(currentPage - 1)}
          className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Anterior
        </button>

        <span>
          Página {currentPage} de {totalPages}
        </span>

        <button
          disabled={currentPage >= totalPages || loading}
          onClick={() => handlePageChange(currentPage + 1)}
          className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Próxima
        </button>
      </div>
    </>
  );
}

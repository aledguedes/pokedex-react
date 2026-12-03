import { useEffect, useState } from 'react';
import type { IResult } from '../../core/types/pokemom-list.types';
import { setAllGenerationList } from '../../core/services/generation-filtered-saved';
import { pokemonTypeTranslations } from '../../core/util/pokemon-translations';
import {
  getAllPokemonGenerationDetails,
  getPokemonCatalog,
  getPokemonGenerations,
  getPokemonTypeDetails,
} from '../../core/services/pokemons';
import { SearchAutocomplete } from '../SearchAutocomplete/SearchAutocomplete';

interface PokeFiltersProps {
  filters: {
    search: string;
    type: string;
    generation: string;
  };
  onFilterChange: (key: string, value: string) => void;
}

export function PokeFilters({ filters, onFilterChange }: PokeFiltersProps) {
  const [defaultPokemon, setDefaultPokemon] = useState<IResult[]>([]);
  const [generationPokemon, setGenerationPokemon] = useState<IResult[]>([]);
  const [loadedGeneration, setLoadedGeneration] = useState('all');
  const [types, setTypes] = useState<IResult[]>([]);
  const [generations, setGenerations] = useState<IResult[]>([]);

  const [loading, setLoading] = useState(true);
  const searchActive = filters.search.trim() !== '';

  useEffect(() => {
    async function loadFilters() {
      try {
        const [pokemonData, typesData, generationsData] = await Promise.all([
          getPokemonCatalog(),
          getPokemonTypeDetails(null),
          getPokemonGenerations(),
        ]);

        setTypes(
          typesData.results.filter((type) => Object.hasOwn(pokemonTypeTranslations, type.name)),
        );

        setDefaultPokemon(pokemonData);
        setGenerations(generationsData.results);
        setAllGenerationList(generationsData);
      } catch (error) {
        console.error('Erro ao carregar filtros:', error);
      } finally {
        setLoading(false);
      }
    }

    loadFilters();
  }, []);

  useEffect(() => {
    if (filters.generation === 'all') return;

    let active = true;
    const generation = filters.generation;

    getAllPokemonGenerationDetails(generation)
      .then((pokemon) => {
        if (!active) return;
        setGenerationPokemon(pokemon);
        setLoadedGeneration(generation);
      })
      .catch((error) => {
        console.error('Erro ao carregar sugestões da geração:', error);
      });

    return () => {
      active = false;
    };
  }, [filters.generation]);

  const pokemon =
    filters.generation === 'all'
      ? defaultPokemon
      : loadedGeneration === filters.generation
        ? generationPokemon
        : [];

  return (
    <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mb-space-xl flex flex-col gap-space-md">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-space-md">
        {/* Certifique-se de que o SearchAutocomplete tenha w-full no container raiz dele */}
        <div className="w-full lg:flex-1">
          <SearchAutocomplete
            value={filters.search}
            suggestions={pokemon}
            onChange={(value) => onFilterChange('search', value)}
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-space-sm">
          <div
            className={`relative flex items-center w-full sm:w-auto bg-surface-container-low rounded-lg px-space-md py-2.5 ${
              searchActive ? 'opacity-50' : ''
            }`}
          >
            <span className="material-symbols-outlined text-on-surface-variant text-[18px] mr-space-xs shrink-0">
              category
            </span>
            <select
              className="w-full bg-transparent font-label-lg text-label-lg text-on-surface focus:outline-none cursor-pointer pr-space-sm disabled:cursor-not-allowed"
              id="type-filter"
              value={filters.type}
              onChange={(event) => onFilterChange('type', event.target.value)}
              disabled={loading || searchActive}
            >
              <option value="all">Tipo: Todos</option>
              {types.map((type) => (
                <option key={type.name} value={type.name}>
                  {pokemonTypeTranslations[type.name]}
                </option>
              ))}
            </select>
          </div>

          <div
            className={`relative flex items-center w-full sm:w-auto bg-surface-container-low rounded-lg px-space-md py-2.5 ${
              searchActive ? 'opacity-50' : ''
            }`}
          >
            <span className="material-symbols-outlined text-on-surface-variant text-[18px] mr-space-xs shrink-0">
              public
            </span>
            <select
              className="w-full bg-transparent font-label-lg text-label-lg text-on-surface focus:outline-none cursor-pointer pr-space-sm disabled:cursor-not-allowed"
              id="gen-filter"
              value={filters.generation}
              onChange={(event) => onFilterChange('generation', event.target.value)}
              disabled={searchActive}
            >
              <option value="all">Todas as Gerações</option>
              {generations.map((generation) => (
                <option key={generation.name} value={generation.url}>
                  {generation.name}
                </option>
              ))}
            </select>
          </div>

          {/* <div className="relative flex items-center w-full sm:w-auto bg-surface-container-low rounded-lg px-space-md py-2.5">
            <span className="material-symbols-outlined text-on-surface-variant text-[18px] mr-space-xs shrink-0">
              sort
            </span>
            <select
              className="w-full bg-transparent font-label-lg text-label-lg text-on-surface focus:outline-none cursor-pointer pr-space-sm"
              id="sort-filter"
            >
              <option value="id-asc">ID: Menor para Maior</option>
              <option value="id-desc">ID: Maior para Menor</option>
              <option value="name-asc">Nome: A – Z</option>
            </select>
          </div> */}

          <button
            className="w-full sm:w-auto text-center font-label-lg text-label-lg text-primary hover:text-on-primary hover:bg-primary px-space-md py-2.5 rounded-lg transition-colors cursor-pointer"
            id="clear-filters"
            type="button"
            onClick={() => onFilterChange('reset', '')}
          >
            Limpar filtros
          </button>
        </div>
      </div>

      <div className="hidden sm:flex flex-wrap items-center gap-space-sm pt-space-xs">
        <span className="font-label-sm text-label-sm text-on-surface-variant mr-space-xs">
          Filtros rápidos:
        </span>

        <button
          className="quick-type-btn px-3 py-1 rounded-full font-label-sm text-label-sm bg-primary text-on-primary transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          data-quick-type="all"
          type="button"
          disabled={searchActive}
          onClick={() => onFilterChange('type', 'all')}
        >
          Todos
        </button>

        {types.map((type) => (
          <button
            key={type.name}
            className="quick-type-btn px-3 py-1 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            data-quick-type={type.name}
            type="button"
            disabled={searchActive}
            onClick={() => onFilterChange('type', type.name)}
          >
            {pokemonTypeTranslations[type.name]}
          </button>
        ))}
      </div>
    </section>
  );
}

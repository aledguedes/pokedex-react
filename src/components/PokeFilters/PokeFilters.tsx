import { useEffect, useState } from 'react';
import type { IResult } from '../../core/types/pokemom-list.types';
import { pokemonTypeTranslations } from '../../core/util/pokemon-translations';
import { getPokemonGenerations, getPokemonTypeDetails } from '../../core/services/pokemons';

interface PokeFiltersProps {
  filters: {
    search: string;
    type: string;
    generation: string;
  };
  onFilterChange: (key: string, value: string) => void;
}

export function PokeFilters({ filters, onFilterChange }: PokeFiltersProps) {
  // const [search, setSearch] = useState('');
  const [types, setTypes] = useState<IResult[]>([]);
  const [generations, setGenerations] = useState<IResult[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFilters() {
      try {
        const [typesData, generationsData] = await Promise.all([
          getPokemonTypeDetails(null),
          getPokemonGenerations(),
        ]);

        setTypes(
          typesData.results.filter((type) => Object.hasOwn(pokemonTypeTranslations, type.name)),
        );

        setGenerations(generationsData.results);
      } catch (error) {
        console.error('Erro ao carregar filtros:', error);
      } finally {
        setLoading(false);
      }
    }

    loadFilters();
  }, []);

  return (
    <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mb-space-xl flex flex-col gap-space-md">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-space-md">
        <div className="relative flex-1 flex items-center bg-surface-container-low rounded-lg px-space-md py-2.5 focus-within:bg-surface-container transition-colors">
          <span className="material-symbols-outlined text-on-surface-variant mr-space-sm">
            search
          </span>
          <input
            className="w-full bg-transparent font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none"
            id="search-input"
            placeholder="Buscar por nome ou ID (ex: Pikachu, #025)..."
            type="text"
            value={filters.search}
            onChange={(event) => onFilterChange('search', event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                onFilterChange('search', event.currentTarget.value);
              }
            }}
          />
          <button
            aria-label="Limpar busca"
            className="hidden text-on-surface-variant hover:text-on-surface transition-colors ml-space-xs"
            id="clear-search"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-space-sm">
          <div className="relative flex items-center bg-surface-container-low rounded-lg px-space-md py-2.5">
            <span className="material-symbols-outlined text-on-surface-variant text-[18px] mr-space-xs">
              category
            </span>
            <select
              className="bg-transparent font-label-lg text-label-lg text-on-surface focus:outline-none cursor-pointer pr-space-sm"
              id="type-filter"
              value={filters.type}
              onChange={(event) => onFilterChange('type', event.target.value)}
              disabled={loading}
            >
              <option value="all">Tipo: Todos</option>
              {types.map((type) => (
                <option key={type.name} value={type.name}>
                  {pokemonTypeTranslations[type.name]}
                </option>
              ))}
            </select>
          </div>
          <div className="relative flex items-center bg-surface-container-low rounded-lg px-space-md py-2.5">
            <span className="material-symbols-outlined text-on-surface-variant text-[18px] mr-space-xs">
              public
            </span>
            <select
              className="bg-transparent font-label-lg text-label-lg text-on-surface focus:outline-none cursor-pointer pr-space-sm"
              id="gen-filter"
              value={filters.generation}
              onChange={(event) => onFilterChange('generation', event.target.value)}
            >
              <option value="all">Todas as Gerações</option>
              {generations.map((generation) => (
                <option key={generation.name} value={generation.name}>
                  {generation.name}
                </option>
              ))}
            </select>
          </div>
          <div className="relative flex items-center bg-surface-container-low rounded-lg px-space-md py-2.5">
            <span className="material-symbols-outlined text-on-surface-variant text-[18px] mr-space-xs">
              sort
            </span>
            <select
              className="bg-transparent font-label-lg text-label-lg text-on-surface focus:outline-none cursor-pointer pr-space-sm"
              id="sort-filter"
            >
              <option value="id-asc">ID: Menor para Maior</option>
              <option value="id-desc">ID: Maior para Menor</option>
              <option value="name-asc">Nome: A – Z</option>
            </select>
          </div>
          <button
            className="font-label-lg text-label-lg text-primary hover:text-on-primary hover:bg-primary px-space-md py-2.5 rounded-lg transition-colors cursor-pointer"
            id="clear-filters"
            type="button"
            onClick={() => {
              onFilterChange('search', '');
              onFilterChange('type', 'all');
              onFilterChange('generation', 'all');
            }}
          >
            Limpar filtros
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
        <span className="font-label-sm text-label-sm text-on-surface-variant mr-space-xs">
          Filtros rápidos:
        </span>
        <button
          className="quick-type-btn px-3 py-1 rounded-full font-label-sm text-label-sm bg-primary text-on-primary transition-colors cursor-pointer"
          data-quick-type="all"
          type="button"
          onClick={() => onFilterChange('type', 'all')}
        >
          Todos
        </button>
        {types.map((type) => (
          <button
            key={type.name}
            className="quick-type-btn px-3 py-1 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
            data-quick-type={type.name}
            type="button"
            onClick={() => onFilterChange('type', type.name)}
          >
            {pokemonTypeTranslations[type.name]}
          </button>
        ))}
      </div>
    </section>
  );
}

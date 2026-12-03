import { useEffect, useRef, useState } from 'react';
import { Cards } from '../../../../../components/Cards/Cards';
import { CardSkeleton } from '../../../../../components/CardSkeleton/CardSkeleton';
import { Pagination } from '../../../../../components/Pagination/Pagination';
import { getPokemonDetailsBySpeciesPage } from '../../../../../core/services/pokemons';
import type { PokemonSummary } from '../../../../../core/types/pokemon-summary.types';
import { summaryPokemonList } from '../../../../../core/util/pokemon-summary';
import type { IGenerationData } from '../../../Generation';

const ITEMS_PER_PAGE = 20;

interface GenerationPokemonListProps {
  generation: IGenerationData;
}

export function GenerationPokemonList({ generation }: GenerationPokemonListProps) {
  const [pageState, setPageState] = useState({ generationId: generation.id, page: 1 });
  const [pokemonPagesCache, setPokemonPagesCache] = useState<Record<string, PokemonSummary[]>>({});
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const cardsSectionRef = useRef<HTMLDivElement | null>(null);

  const currentPage = pageState.generationId === generation.id ? pageState.page : 1;
  const totalPages = Math.max(1, Math.ceil(generation.pokemons.length / ITEMS_PER_PAGE));
  const activeKey = `${generation.id}:${currentPage}`;
  const cachedPokemons = pokemonPagesCache[activeKey];
  const hasError = errorKey === activeKey;
  const cardsLoading = !cachedPokemons && !hasError;

  useEffect(() => {
    if (cachedPokemons || hasError) return;

    const controller = new AbortController();
    let active = true;

    getPokemonDetailsBySpeciesPage(
      generation.pokemons,
      currentPage,
      ITEMS_PER_PAGE,
      controller.signal,
    )
      .then((result) => {
        if (!active) return;

        const summary = summaryPokemonList(result.results);
        setPokemonPagesCache((prev) => ({ ...prev, [activeKey]: summary }));
      })
      .catch((error) => {
        if (!active || (error instanceof Error && error.name === 'AbortError')) return;
        console.error('Erro ao carregar Pokémon da geração:', error);
        setErrorKey(activeKey);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [generation.pokemons, activeKey, cachedPokemons, hasError, currentPage]);

  function handlePageChange(nextPage: number) {
    if (nextPage < 1 || nextPage > totalPages) return;
    setPageState({ generationId: generation.id, page: nextPage });
    cardsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div ref={cardsSectionRef} className="space-y-space-md scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs">
        <div>
          <h3 className="font-headline-md text-headline-md text-on-surface">
            Pokémon da {generation.name}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {generation.total_species} espécies catalogadas em {generation.main_region}
          </p>
        </div>
        <span className="font-mono-stat text-mono-stat text-on-surface-variant">
          Página {currentPage} de {totalPages}
        </span>
      </div>

      {hasError ? (
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col items-center text-center gap-space-sm">
          <p className="font-body-md text-body-md text-on-surface-variant">
            Não foi possível carregar os Pokémon desta geração.
          </p>
          <button
            type="button"
            onClick={() => setErrorKey(null)}
            className="px-4 py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-colors cursor-pointer"
          >
            Tentar novamente
          </button>
        </div>
      ) : cardsLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {Array.from({ length: Math.min(ITEMS_PER_PAGE, generation.total_species || 6) }).map(
            (_, index) => (
              <CardSkeleton key={index} />
            ),
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {(cachedPokemons ?? []).map((pokemon) => (
            <Cards key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          disabled={cardsLoading}
          ariaLabel="Paginação da geração"
          className="pt-space-md"
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}

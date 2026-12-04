import { useEffect, useMemo, useRef, useState } from 'react';
import { Cards } from '../../components/Cards/Cards';
import { Pagination } from '../../components/Pagination/Pagination';
import { useFavorites } from '../../core/hooks/useFavorites';
import { computeFavoriteTypeStats } from '../../core/util/favorites-stats';
import { FavoritesEmptyState } from './components/FavoritesEmptyState/FavoritesEmptyState';
import {
  FavoritesHeader,
  type FavoritesViewMode,
} from './components/FavoritesHeader/FavoritesHeader';
import { FavoritesSidebar } from './components/FavoritesSidebar/FavoritesSidebar';
import { FavoritesToast } from './components/FavoritesToast/FavoritesToast';
import {
  ClearFavorites,
  type ConfirmDialogHandle,
} from '../../components/ClearFavorites/ClearFavorites';

const ITEMS_PER_PAGE = 20;

export function Component() {
  const dialogRef = useRef<ConfirmDialogHandle>(null);

  const { favorites, toggleFavorite } = useFavorites();

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<FavoritesViewMode>('grid');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const term = search.toLowerCase().replace('#', '').trim();

  const filtered = useMemo(() => {
    return favorites.filter((pokemon) => {
      if (!term) return true;
      const normalizedId = String(pokemon.id).toLowerCase().replace(/^0+/, '');
      const normalizedTerm = term.replace(/^0+/, '');
      return (
        pokemon.name.toLowerCase().includes(term) ||
        String(pokemon.id).toLowerCase() === term ||
        normalizedId === normalizedTerm
      );
    });
  }, [favorites, term]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const visible = useMemo(
    () => filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE),
    [filtered, currentPage],
  );

  const typeStats = useMemo(() => computeFavoriteTypeStats(favorites), [favorites]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleClearAll = () => {
    if (favorites.length === 0) return;

    dialogRef.current?.open();
  };

  const handleConfirm = (confirmed: boolean) => {
    if (!confirmed) return;

    favorites.forEach((pokemon) => {
      toggleFavorite(pokemon);
    });

    setPage(1);
    setToastMessage('Todos os favoritos foram removidos.');
  };

  return (
    <>
      <div className="w-full flex flex-col gap-space-xl">
        <FavoritesHeader
          totalFavorites={favorites.length}
          search={search}
          viewMode={viewMode}
          onSearchChange={handleSearchChange}
          onViewModeChange={setViewMode}
          onClearAll={handleClearAll}
        />

        {/* Conteúdo Principal: Grade/Lista (8 colunas) + Sidebar (4 colunas) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <section className="lg:col-span-8 flex flex-col gap-space-md min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-space-xs">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline">
                {viewMode === 'grid' ? 'Grade Ativa' : 'Lista Ativa'}
              </span>
              <span className="font-mono-stat text-mono-stat text-outline">
                Exibindo {visible.length} de {filtered.length}{' '}
                {filtered.length === 1 ? 'item' : 'itens'}
              </span>
            </div>

            {visible.length > 0 ? (
              <>
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-2 sm:grid-cols-3 gap-4'
                      : 'grid grid-cols-2 gap-4'
                  }
                >
                  {visible.map((pokemon, index) => (
                    <div
                      key={pokemon.id}
                      className={
                        viewMode === 'list' &&
                        visible.length % 2 !== 0 &&
                        index === visible.length - 1
                          ? 'col-span-2'
                          : ''
                      }
                    >
                      <Cards pokemon={pokemon} layout={viewMode} />
                    </div>
                  ))}
                </div>

                {totalPages > 1 && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    ariaLabel="Paginação dos favoritos"
                    className="mt-space-md pt-space-sm"
                    onPageChange={setPage}
                  />
                )}
              </>
            ) : (
              <FavoritesEmptyState
                hasFavorites={favorites.length > 0}
                onClearSearch={() => handleSearchChange('')}
              />
            )}
          </section>

          <FavoritesSidebar totalFavorites={favorites.length} typeStats={typeStats} />
        </div>

        <FavoritesToast message={toastMessage} />
      </div>
      <ClearFavorites ref={dialogRef} onConfirm={handleConfirm} />
    </>
  );
}

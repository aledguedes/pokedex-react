export type FavoritesViewMode = 'grid' | 'list';

interface FavoritesHeaderProps {
  totalFavorites: number;
  search: string;
  viewMode: FavoritesViewMode;
  onSearchChange: (value: string) => void;
  onViewModeChange: (mode: FavoritesViewMode) => void;
  onClearAll: () => void;
}

export function FavoritesHeader({
  totalFavorites,
  search,
  viewMode,
  onSearchChange,
  onViewModeChange,
  onClearAll,
}: FavoritesHeaderProps) {
  return (
    <header className="flex flex-col gap-space-lg">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-md">
        <div className="flex flex-col gap-space-xs max-w-2xl">
          <div className="flex items-center gap-space-xs">
            <span className="w-2 h-2 rounded-full bg-primary inline-block" />
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">
              Coleção pessoal
            </span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
            Meus Favoritos
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Pokémon salvos neste navegador. A lista permanece disponível mesmo sem uma conta.
          </p>
        </div>

        {totalFavorites > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="w-full sm:w-auto flex items-center justify-center gap-space-xs px-space-md py-space-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-all shadow-sm cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]">delete_sweep</span>
            <span className="font-label-lg text-label-lg">Limpar todos os favoritos</span>
          </button>
        )}
      </div>

      {/* Barra de Resumo, Busca e Alternância de Visualização */}
      <div className="bg-surface-container-lowest p-space-md sm:p-space-lg rounded-xl shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-sm min-w-0">
          <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary shrink-0">
            <span
              className="material-symbols-outlined text-[22px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              favorite
            </span>
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-space-xs">
              <span className="font-title-md text-title-md text-on-surface">
                {totalFavorites} Pokémon
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                {totalFavorites === 1 ? 'salvo localmente' : 'salvos localmente'}
              </span>
            </div>
            <span className="block font-body-sm text-body-sm text-outline">
              Sincronizado com armazenamento local
            </span>
          </div>
        </div>

        <div className="flex items-center gap-space-sm w-full md:flex-1 md:max-w-md min-w-0">
          <div className="relative flex-1 min-w-0 flex items-center">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px] pointer-events-none">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Buscar favorito por nome ou ID..."
              className="w-full pl-10 pr-16 py-2.5 rounded-lg bg-surface text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
            />
            {search && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 text-body-sm font-label-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                Limpar
              </button>
            )}
          </div>

          <div className="flex items-center bg-surface-container-low rounded-lg p-1 shrink-0">
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              title="Grade de Cards"
              aria-label="Visualizar em grade"
              aria-pressed={viewMode === 'grid'}
              className={`px-2.5 py-1.5 rounded-md transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">grid_view</span>
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('list')}
              title="Visualização em Lista"
              aria-label="Visualizar em lista"
              aria-pressed={viewMode === 'list'}
              className={`px-2.5 py-1.5 rounded-md transition-all cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">view_agenda</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

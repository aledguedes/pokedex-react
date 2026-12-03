import { Link } from 'react-router';

interface FavoritesEmptyStateProps {
  hasFavorites: boolean;
  onClearSearch: () => void;
}

export function FavoritesEmptyState({ hasFavorites, onClearSearch }: FavoritesEmptyStateProps) {
  return (
    <div className="bg-surface-container-lowest p-space-lg sm:p-space-xl rounded-xl shadow-sm flex flex-col items-center text-center gap-space-md">
      <div className="w-24 h-24 rounded-full bg-surface-container-low flex items-center justify-center p-3">
        <svg className="w-16 h-16 text-outline-variant" fill="none" viewBox="0 0 64 64">
          <circle cx="32" cy="32" fill="none" r="28" stroke="currentColor" strokeWidth="4" />
          <line stroke="currentColor" strokeWidth="4" x1="4" x2="60" y1="32" y2="32" />
          <circle cx="32" cy="32" fill="#ffffff" r="10" stroke="currentColor" strokeWidth="4" />
          <circle cx="32" cy="32" fill="currentColor" r="4" />
          <path
            d="M 20 18 Q 32 10 44 18"
            opacity="0.4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="flex flex-col gap-1 max-w-md">
        <h2 className="font-headline-sm text-headline-sm text-on-surface">
          {!hasFavorites
            ? 'Nenhum Pokémon favoritado ainda'
            : 'Nenhum favorito encontrado para essa busca'}
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant">
          {!hasFavorites
            ? 'Quando você favoritar Pokémon navegando pela lista ou detalhe, eles aparecerão catalogados aqui para consulta rápida.'
            : 'Tente buscar por outro nome ou número de ID, ou limpe o filtro atual.'}
        </p>
      </div>

      {!hasFavorites ? (
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-space-xs py-2.5 px-space-lg rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg shadow-sm transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">travel_explore</span>
          <span>Explorar Catálogo</span>
        </Link>
      ) : (
        <button
          type="button"
          onClick={onClearSearch}
          className="inline-flex items-center justify-center gap-space-xs py-2 px-space-md rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg transition-colors cursor-pointer"
        >
          Limpar busca
        </button>
      )}
    </div>
  );
}

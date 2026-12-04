import { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { useFavorites } from '../../../../core/hooks/useFavorites';
import { favoriteFromDetail } from '../../../../core/services/favorites';
import type { PokemonDetail as PokemonDetailType } from '../../../../core/types/pokemonDetail.types';

type PokemonNavData = {
  prev: number | null;
  current: number;
  next: number | null;
};

function formatPokemonId(id: number | null | undefined): string {
  if (!id || id < 1) return '---';
  return `#${String(id).padStart(3, '0')}`;
}

function getPokemonNav(currentId: number): PokemonNavData {
  try {
    const raw = sessionStorage.getItem('pokemon_nav');
    const parsed = raw ? (JSON.parse(raw) as Partial<PokemonNavData>) : {};
    const next =
      typeof parsed.next === 'number' && parsed.next > currentId ? parsed.next : currentId + 1;

    return {
      prev: currentId > 1 ? currentId - 1 : null,
      current: currentId,
      next,
    };
  } catch {
    return {
      prev: currentId > 1 ? currentId - 1 : null,
      current: currentId,
      next: currentId + 1,
    };
  }
}

type DetailHeaderProps = {
  pokemon: PokemonDetailType;
};

export function DetailHeader({ pokemon }: DetailHeaderProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const routeId = Number(id) > 0 ? Number(id) : 1;
  const favorited = isFavorite(String(pokemon.identification.id));

  const navData = useMemo(() => getPokemonNav(routeId), [routeId]);

  function handleStep(targetId: number | null) {
    if (!targetId) return;

    const updated: PokemonNavData = {
      prev: targetId > 1 ? targetId - 1 : null,
      current: targetId,
      next: targetId + 1,
    };

    try {
      sessionStorage.setItem('pokemon_nav', JSON.stringify(updated));
    } catch {
      // Ignora falhas de acesso ao sessionStorage
    }

    navigate(`/pokemon/${targetId}`);
  }

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-space-md mb-space-lg bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
      <div className="flex items-center gap-space-sm w-full md:w-auto justify-between md:justify-start">
        <Link
          className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-on-surface hover:text-primary transition-colors py-1.5 px-3 rounded-lg bg-surface-container-low hover:bg-surface-container"
          to="/"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>Voltar ao Catálogo</span>
        </Link>
        <div className="flex items-center gap-1.5 md:hidden">
          <button
            className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all cursor-pointer ${
              favorited
                ? 'bg-primary-fixed text-primary'
                : 'bg-surface-container text-on-surface-variant'
            }`}
            aria-label={favorited ? 'Remover dos favoritos' : 'Favoritar'}
            aria-pressed={favorited}
            type="button"
            onClick={() => toggleFavorite(favoriteFromDetail(pokemon))}
          >
            <span
              className="material-symbols-outlined text-[20px]"
              style={favorited ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              favorite
            </span>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center gap-space-sm w-full md:w-auto">
        <button
          className="flex items-center gap-space-xs px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container disabled:opacity-40 disabled:pointer-events-none transition-all group cursor-pointer"
          disabled={!navData.prev}
          onClick={() => handleStep(navData.prev)}
          type="button"
        >
          <span className="material-symbols-outlined text-on-surface-variant group-hover:-translate-x-0.5 transition-transform text-[18px]">
            chevron_left
          </span>
          <span className="font-mono-id text-mono-id text-on-surface-variant">
            {formatPokemonId(navData.prev)}
          </span>
          <span className="font-label-sm text-label-sm text-on-surface hidden sm:inline">
            Anterior
          </span>
        </button>

        <div className="px-3 py-1 rounded-full bg-primary text-on-primary font-mono-id text-mono-id shadow-sm text-center">
          {formatPokemonId(navData.current)} Atual
        </div>

        <button
          className="flex items-center gap-space-xs px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container disabled:opacity-40 disabled:pointer-events-none transition-all group cursor-pointer"
          disabled={!navData.next}
          onClick={() => handleStep(navData.next)}
          type="button"
        >
          <span className="font-mono-id text-mono-id text-on-surface-variant">
            {formatPokemonId(navData.next)}
          </span>
          <span className="font-label-sm text-label-sm text-on-surface hidden sm:inline">
            Próximo
          </span>
          <span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-0.5 transition-transform text-[18px]">
            chevron_right
          </span>
        </button>
      </div>

      <div className="hidden md:flex items-center gap-space-sm">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>PokéAPI v2 Synced</span>
        </div>
        <button
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-label-sm text-label-sm transition-transform active:scale-95 cursor-pointer ${
            favorited
              ? 'bg-primary-fixed text-primary'
              : 'bg-surface-container text-on-surface-variant'
          }`}
          aria-pressed={favorited}
          type="button"
          onClick={() => toggleFavorite(favoriteFromDetail(pokemon))}
        >
          <span
            className="material-symbols-outlined text-[18px]"
            style={favorited ? { fontVariationSettings: "'FILL' 1" } : undefined}
          >
            favorite
          </span>
          <span>{favorited ? 'Favoritado' : 'Favoritar'}</span>
        </button>
      </div>
    </div>
  );
}

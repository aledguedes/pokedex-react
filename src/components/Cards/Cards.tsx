import { useNavigate } from 'react-router';
import { useFavorites } from '../../core/hooks/useFavorites';
import type { PokemonSummary } from '../../core/types/pokemon-summary.types';
import { pokemonTypeTranslations } from '../../core/util/pokemon-translations';

interface CardsProps {
  pokemon: PokemonSummary;
  layout?: 'grid' | 'list';
}

export function Cards({ pokemon, layout = 'grid' }: CardsProps) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const numericId = Number(pokemon.id);
  const favorited = isFavorite(pokemon.id);

  function handleNavigate(id: number) {
    const navState = {
      prev: id > 1 ? id - 1 : null,
      current: id,
      next: id + 1,
    };

    try {
      sessionStorage.setItem('pokemon_nav', JSON.stringify(navState));
    } catch {
      // Ignora falhas de acesso ao sessionStorage (ex.: modo privado restrito)
    }

    navigate(`/pokemon/${id}`);
  }

  const favoriteButton = (
    <button
      aria-label={favorited ? `Remover ${pokemon.name} dos favoritos` : `Favoritar ${pokemon.name}`}
      aria-pressed={favorited}
      className={`fav-btn transition-colors cursor-pointer ${
        favorited ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
      }`}
      type="button"
      onClick={() => toggleFavorite(pokemon)}
    >
      <span
        className="material-symbols-outlined text-[22px]"
        style={favorited ? { fontVariationSettings: "'FILL' 1" } : undefined}
      >
        favorite
      </span>
    </button>
  );

  if (layout === 'list') {
    return (
      <div
        className="pokemon-card group bg-surface-container-lowest rounded-xl p-space-md sm:p-space-lg shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-space-md"
        data-id={pokemon.id}
        data-name={pokemon.name}
        data-types={pokemon.types.map((type) => type.type.name).join(' ')}
      >
        <div className="bg-surface-container-low rounded-xl p-space-sm w-20 h-20 sm:w-24 sm:h-24 shrink-0 flex items-center justify-center overflow-hidden">
          <img
            className="w-4/5 h-4/5 object-contain group-hover:scale-105 transition-transform duration-300"
            alt={pokemon.name}
            src={pokemon.image}
          />
        </div>

        <div className="flex-1 min-w-0 flex flex-col gap-space-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-id text-mono-id text-on-surface-variant">
              #{String(numericId).padStart(3, '0')}
            </span>
            <div className="sm:hidden">{favoriteButton}</div>
          </div>

          <h2 className="font-headline-sm text-headline-sm text-on-surface truncate capitalize">
            {pokemon.name}
          </h2>

          <div className="flex flex-wrap items-center gap-space-xs">
            {pokemon.types.map((type) => (
              <span
                key={type.slot}
                className={`px-2.5 py-0.5 rounded-full font-label-sm text-label-sm ${type.color}`}
              >
                {pokemonTypeTranslations[type.type.name] ?? type.type.name}
              </span>
            ))}
          </div>

          <button
            aria-label={`Ver detalhes de ${pokemon.name}`}
            className="sm:hidden w-full mt-1 text-center py-1.5 bg-primary text-on-primary rounded-lg cursor-pointer hover:bg-primary-container font-label-sm text-label-sm transition-colors"
            onClick={() => handleNavigate(numericId)}
            type="button"
          >
            Ver detalhes
          </button>
        </div>

        <div className="hidden sm:flex flex-col items-end justify-between self-stretch shrink-0">
          {favoriteButton}
          <button
            aria-label={`Ver detalhes de ${pokemon.name}`}
            className="px-4 py-2 bg-primary text-on-primary rounded-lg cursor-pointer hover:bg-primary-container font-label-lg text-label-lg transition-colors"
            onClick={() => handleNavigate(numericId)}
            type="button"
          >
            Ver detalhes
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="pokemon-card group bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
      data-id={pokemon.id}
      data-name={pokemon.name}
      data-types={pokemon.types.map((type) => type.type.name).join(' ')}
    >
      <div className="flex items-center justify-between mb-space-md">
        <span className="font-mono-id text-mono-id text-on-surface-variant">
          #{String(numericId).padStart(3, '0')}
        </span>
        {favoriteButton}
      </div>

      <div className="bg-surface-container-low rounded-xl p-space-md mb-space-md flex items-center justify-center aspect-square overflow-hidden">
        <img
          className="w-3/5 h-3/5 object-contain group-hover:scale-105 transition-transform duration-300"
          alt={pokemon.name}
          src={pokemon.image}
        />
      </div>

      <div className="flex flex-col gap-space-sm">
        <h2 className="font-headline-sm text-headline-sm text-on-surface truncate">
          {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
        </h2>

        <div className="flex flex-wrap items-center gap-space-xs">
          {pokemon.types.map((type) => (
            <span
              key={type.slot}
              className={`px-2.5 py-0.5 rounded-full font-label-sm text-label-sm ${type.color}`}
            >
              {pokemonTypeTranslations[type.type.name] ?? type.type.name}
            </span>
          ))}
        </div>

        <button
          aria-label={`Ver detalhes de ${pokemon.name}`}
          className="w-full mt-2 text-center py-2 bg-primary text-[13px] text-on-primary rounded-lg cursor-pointer hover:bg-primary-hover transition-colors"
          onClick={() => handleNavigate(numericId)}
          type="button"
        >
          Ver detalhes
        </button>
      </div>
    </div>
  );
}

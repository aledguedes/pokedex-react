import { useNavigate } from 'react-router';
import type { PokemonSummary } from '../../core/types/pokemon-summary.types';

export function Cards({ pokemon }: { pokemon: PokemonSummary }) {
  const navigate = useNavigate();
  return (
    <div
      className="pokemon-card group bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
      data-id={pokemon.id}
      data-name={pokemon.name}
      data-types={pokemon.types.map((type) => type.type.name).join(' ')}
    >
      <div className="flex items-center justify-between mb-space-md">
        <span className="font-mono-id text-mono-id text-on-surface-variant">
          #
          {pokemon.id < '99' ? `00${pokemon.id}` : pokemon.id < '9' ? `0${pokemon.id}` : pokemon.id}
        </span>
        <button
          aria-label={`Favoritar ${pokemon.name}`}
          className="fav-btn text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          type="button"
        >
          <span className="material-symbols-outlined text-[22px]">favorite</span>
        </button>
      </div>
      <div className="bg-surface-container-low rounded-xl p-space-md mb-space-md flex items-center justify-center aspect-square overflow-hidden">
        <img
          className="w-4/5 h-4/5 object-contain group-hover:scale-105 transition-transform duration-300"
          data-alt="Clean 3D-inspired digital illustration of Bulbasaur, a small teal amphibian creature with a vibrant green plant bulb on its back, centered on a soft neutral light gray studio background, crisp lighting, modern minimalist Pokedex art style."
          src={pokemon.image}
        />
      </div>
      <div className="flex flex-col gap-space-sm">
        <h2 className="font-headline-sm text-headline-sm text-on-surface truncate">
          {pokemon.name}
        </h2>
        <div className="flex flex-wrap items-center gap-space-xs">
          {pokemon.types.map((type) => (
            <span
              key={type.slot}
              className={`px-2.5 py-0.5 rounded-full font-label-sm text-label-sm ${type.color}`}
            >
              {type.type.name.charAt(0).toUpperCase() + type.type.name.slice(1)}
            </span>
          ))}
        </div>
        <div className="w-full mt-2" onClick={() => navigate(`/pokemon/${pokemon.id}`)}>
          <button
            aria-label={`Ver detalhes de ${pokemon.name}`}
            className="w-full text-center py-2 bg-primary text-on-primary rounded-lg cursor-pointer hover:bg-primary-hover transition-colors"
            type="button"
          >
            Ver detalhes
          </button>
        </div>
      </div>
    </div>
  );
}

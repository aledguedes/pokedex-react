import type { PokemonDetail as PokemonDetailType } from '../../../../core/types/pokemonDetail.types';
import { getPokemonTypeBadgeClass } from '../../../../core/util/pokemon-summary';
import { pokemonTypeTranslations } from '../../../../core/util/pokemon-translations';

type DetailCardImageProps = {
  pokemon: PokemonDetailType;
};

export function DetailCardImage({ pokemon }: DetailCardImageProps) {
  const { identification } = pokemon;

  return (
    <div className="relative flex-1 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm overflow-hidden flex flex-col items-center justify-between">
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary-fixed opacity-40 blur-3xl pointer-events-none"></div>

      <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-secondary-fixed opacity-30 blur-2xl pointer-events-none"></div>

      <div className="w-full flex items-center justify-between gap-space-sm relative z-10">
        <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-mono-id text-mono-id tracking-wider font-semibold">
          #{String(identification.pokedexNumber).padStart(3, '0')}
        </span>
        <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm text-right">
          {identification.genus}
        </span>
      </div>

      <div className="relative z-10 w-full flex justify-center py-space-md">
        <img
          className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-xl transition-transform hover:scale-105 duration-300"
          src={identification.image}
          alt={`Imagem de ${identification.name}`}
        />
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-center gap-space-sm">
        {identification.types.map((type) => (
          <span
            key={type}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full font-label-sm text-label-sm tracking-wide uppercase shadow-sm ${getPokemonTypeBadgeClass(type)}`}
          >
            {pokemonTypeTranslations[type] ?? type}
          </span>
        ))}
      </div>

      <div className="relative z-10 w-full min-h-[4.5rem] flex items-start justify-center mt-space-xs text-center font-body-sm text-body-sm text-on-surface-variant">
        {identification.description || 'Sem descrição disponível.'}
      </div>
    </div>
  );
}

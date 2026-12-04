import type { PokemonDetail as PokemonDetailType } from '../../../../core/types/pokemonDetail.types';
import { getPokemonClassification } from '../pokemonClassification/pokemonClassification';
import { PokemonStatisticsCard } from '../PokemonStatisticsCard/PokemonStatisticsCard';

type DetailCardImageProps = {
  pokemon: PokemonDetailType;
};

export function DetailCardStatistics({ pokemon }: DetailCardImageProps) {
  const classification = getPokemonClassification(pokemon.statistics);

  const totalStats = pokemon.statistics.reduce((total, stat) => total + stat.value, 0);

  const maxBST = pokemon.statistics.length * 255;
  const bstPercentage = Math.min((totalStats / maxBST) * 100, 100);

  return (
    <div className="flex-1 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md">
        <div className="flex flex-col lg:flex-row lg:items-center gap-2">
          <div className="flex items-center justify-start gap-2">
            <span className="font-mono-id text-mono-id text-primary font-bold">
              {pokemon.identification.generation} Pokédex • #
              {String(pokemon.identification.pokedexNumber).padStart(3, '0')}
            </span>

            <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm text-center lg:text-left">
              {pokemon.identification.stage}
            </span>
          </div>

          <h1 className="text-left font-headline-lg text-headline-lg text-on-surface tracking-tight mt-1 lg:mt-0">
            {pokemon.identification.name.charAt(0).toUpperCase() +
              pokemon.identification.name.slice(1)}
          </h1>
        </div>

        {/* Indicador BST */}
        <div className="flex items-center gap-space-sm bg-surface-container-low px-4 py-2.5 rounded-xl">
          <svg className="w-10 h-10 shrink-0" viewBox="0 0 36 36">
            <path
              className="text-surface-container"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            />

            <path
              className={classification.color}
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeDasharray={`${bstPercentage}, 100`}
              strokeLinecap="round"
              strokeWidth="3"
            />

            <text
              className="fill-current text-on-surface font-mono-stat font-bold text-[10px]"
              textAnchor="middle"
              x="18"
              y="20.5"
            >
              {totalStats}
            </text>
          </svg>

          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Classificação BST
            </span>

            <span className="font-label-lg text-label-lg text-on-surface">
              {classification.description}
            </span>
          </div>
        </div>
      </div>

      {/* Separador entre identificação e estatísticas */}
      <div className="border-t border-outline-variant/30" />

      {/* Estatísticas */}
      <div className="flex-1 flex flex-col gap-space-md">
        <div className="flex items-center justify-between pb-space-xs">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]">bar_chart</span>

            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Atributos Básicos (Base Stats)
            </h2>
          </div>

          {/* <span className="font-body-sm text-body-sm text-on-surface-variant">
            Máximo Base: 255
          </span> */}
        </div>

        <div className="flex-1 grid grid-cols-12 content-center items-center gap-x-2 gap-y-space-sm">
          {pokemon.statistics.map((item) => (
            <PokemonStatisticsCard key={item.name} statistics={item} />
          ))}
        </div>

        {/* Total e classificação */}
        <div className="mt-auto pt-space-md bg-surface-container-low rounded-lg p-space-md flex flex-col sm:flex-row items-center justify-between gap-space-sm">
          <div className="flex items-center gap-space-sm">
            <span className="font-headline-sm text-headline-sm text-on-surface">Total:</span>

            <span className="font-headline-md text-headline-md text-primary font-bold font-mono-stat">
              {totalStats}
            </span>
          </div>

          <div className="flex items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm">
            <span className={`material-symbols-outlined text-[18px] ${classification.color}`}>
              {classification.icon}
            </span>

            <span>
              {classification.title} / {classification.description}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

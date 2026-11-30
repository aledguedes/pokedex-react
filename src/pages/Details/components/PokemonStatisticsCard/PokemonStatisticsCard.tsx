import type { PokemonDetail as PokemonDetailType } from '../../../../core/types/pokemonDetail.types';

type PokemonStatisticsCardProps = {
  statistics: PokemonDetailType['statistics'][number];
};

function getStatisticColor(value: number): string {
  if (value >= 150) return 'bg-purple-500';
  if (value >= 100) return 'bg-emerald-500';
  if (value >= 70) return 'bg-blue-500';
  if (value >= 50) return 'bg-yellow-500';

  return 'bg-red-500';
}

export function PokemonStatisticsCard({ statistics }: PokemonStatisticsCardProps) {
  const percentage = Math.min((statistics.value / 255) * 100, 100);
  const color = getStatisticColor(statistics.value);

  return (
    <>
      <span className="col-span-4 sm:col-span-3 font-label-lg text-label-lg text-on-surface-variant">
        {statistics.name}
      </span>

      <span className="col-span-1 sm:col-span-1 font-mono-stat text-mono-stat text-on-surface font-bold text-right">
        {statistics.value}
      </span>

      <div className="col-span-7 sm:col-span-8 bg-surface-container h-2.5 rounded-full overflow-hidden">
        <div
          className={`${color} h-full rounded-full transition-all duration-700`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </>
  );
}

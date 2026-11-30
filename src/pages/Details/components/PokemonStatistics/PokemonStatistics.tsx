import type { PokemonDetail } from '../../../../core/types/pokemonDetail.types';
export function PokemonStatistics({ statistics }: { statistics: PokemonDetail['statistics'] }) {
  return (
    <div>
      {statistics.map((stat) => (
        <div key={stat.name}>
          <span>{stat.name}</span>
          <span>{stat.value}</span>
        </div>
      ))}
    </div>
  );
}

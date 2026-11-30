import { DetailCardImage } from '../DetailCardImage/DetailCardImage';
import { DetailHeader } from '../DetailHeader/DetailHeader';
import type { PokemonDetail as PokemonDetailType } from '../../../../core/types/pokemonDetail.types';
import { DetailCardStatistics } from '../DetailCardStatistics/DetailCardImage';
import { PokemonEvolution } from '../PokemonEvolution/PokemonEvolution';

type PokemonDetailProps = {
  pokemon: PokemonDetailType;
};

export function PokemonDetail({ pokemon }: PokemonDetailProps) {
  return (
    <div className="w-full pt-16 bg-surface min-h-screen">
      <div className="flex flex-col w-full">
        <div className="w-full max-w-7xl mx-auto px-margin py-space-md">
          <DetailHeader />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <div className="lg:col-span-5 flex flex-col gap-space-md">
            <DetailCardImage pokemon={pokemon} />
          </div>
          <div className="lg:col-span-7 flex flex-col gap-space-md">
            <DetailCardStatistics pokemon={pokemon} />
          </div>
        </div>
        <div className="mt-4">
          <PokemonEvolution pokemon={pokemon} />
        </div>
      </div>
    </div>
  );
}

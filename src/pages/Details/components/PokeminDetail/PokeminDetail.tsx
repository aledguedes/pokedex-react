import { DetailCardImage } from '../DetailCardImage/DetailCardImage';
import { DetailHeader } from '../DetailHeader/DetailHeader';
import type { PokemonDetail as PokemonDetailType } from '../../../../core/types/pokemonDetail.types';
import { DetailCardStatistics } from '../DetailCardStatistics/DetailCardImage';
import { PokemonEvolution } from '../PokemonEvolution/PokemonEvolution';
import { PokemonOverview } from '../PokemonOverview/PokemonOverview';

type PokemonDetailProps = {
  pokemon: PokemonDetailType;
};

export function PokemonDetail({ pokemon }: PokemonDetailProps) {
  return (
    <div className="w-full pt-8 bg-surface min-h-screen">
      <div className="flex flex-col w-full">
        <div className="w-full mx-auto">
          <DetailHeader pokemon={pokemon} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-space-md">
            <DetailCardImage pokemon={pokemon} />
            <PokemonOverview pokemon={pokemon} />
          </div>
          <div className="lg:col-span-7 flex flex-col gap-space-md">
            <DetailCardStatistics pokemon={pokemon} />
            <PokemonEvolution pokemon={pokemon} />
          </div>
        </div>
        {/* <div className="mt-4">
        </div> */}
      </div>
    </div>
  );
}

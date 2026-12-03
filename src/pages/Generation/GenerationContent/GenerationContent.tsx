import { regionMetadata } from '../../../core/util/generation-region-metadata';
import type { IGenerationData } from '../Generation';
import { ActiveGenerationBanner } from './components/ActiveGenerationBanner/ActiveGenerationBanner';
import { GenerationHeader } from './components/GenerationHeader/GenerationHeader';
import { GenerationPokemonList } from './components/GenerationPokemonList/GenerationPokemonList';
import { LegendaryPokemonList } from './components/LegendaryPokemonList/LegendaryPokemonList';
import { RegionSpotlight } from './components/RegionSpotlight/RegionSpotlight';

interface GenerationContentProps {
  generation: IGenerationData[];
  selectedGeneration: number;
  loading: boolean;
}

export function GenerationContent({
  generation,
  selectedGeneration,
  loading,
}: GenerationContentProps) {
  if (loading) {
    return (
      <div className="p-space-lg rounded-xl bg-surface-container-lowest">
        Carregando informações das gerações...
      </div>
    );
  }

  const selected = generation.find((item) => item.id === selectedGeneration);

  if (!selected) {
    return (
      <div className="p-space-lg rounded-xl bg-surface-container-lowest">
        Nenhuma geração encontrada.
      </div>
    );
  }

  const metadata = regionMetadata[selected.id];
  const totalGenerations = generation.length;
  const totalSpecies = generation.reduce((acc, item) => acc + item.total_species, 0);

  return (
    <>
      <GenerationHeader
        totalGenerations={totalGenerations}
        totalSpecies={totalSpecies}
        selectedGenerationId={selected.id}
      />

      <ActiveGenerationBanner generation={selected} />

      <RegionSpotlight generation={selected} metadata={metadata} />

      <LegendaryPokemonList
        generationId={selected.id}
        legendaryPokemon={selected.legendary_pokemon}
      />

      <GenerationPokemonList generation={selected} />
    </>
  );
}

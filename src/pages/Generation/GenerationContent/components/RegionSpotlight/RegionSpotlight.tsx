import type { IRegionMetadata } from '../../../../../core/util/generation-region-metadata';
import type { IGenerationData } from '../../../Generation';

interface RegionSpotlightProps {
  generation: IGenerationData;
  metadata?: IRegionMetadata;
}

export function RegionSpotlight({ generation, metadata }: RegionSpotlightProps) {
  return (
    <div
      className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-lg mb-space-lg shadow-sm"
      id="region-spotlight"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between gap-space-lg">
        <div className="space-y-space-xs max-w-xl z-10">
          <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary font-bold">
            <span className="material-symbols-outlined text-[16px]">stars</span>
            Destaque da Região de {generation.main_region}
          </span>

          <h3 className="font-headline-md text-headline-md text-on-surface tracking-tight">
            {metadata?.highlight || `Explore a região de ${generation.main_region}`}
          </h3>

          <p className="font-body-md text-body-md text-on-surface-variant">
            {metadata?.description ||
              `Conheça os Pokémon e as histórias da região de ${generation.main_region}.`}
          </p>

          <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
            <div className="px-3 py-1 rounded bg-surface-container font-mono-stat text-mono-stat text-on-surface font-semibold">
              {generation.total_species} Entradas
            </div>

            {metadata?.gyms !== undefined && (
              <div className="px-3 py-1 rounded bg-surface-container font-mono-stat text-mono-stat text-on-surface font-semibold">
                {metadata.gyms} Ginásios
              </div>
            )}

            <div className="px-3 py-1 rounded bg-surface-container font-mono-stat text-mono-stat text-on-surface font-semibold">
              {metadata?.extra || `Geração ${generation.id}`}
            </div>
          </div>
        </div>

        <div className="w-full lg:w-96 h-48 rounded-xl overflow-hidden relative shadow-inner">
          <img
            className="w-full h-full object-contain bg-surface-container"
            src={
              metadata?.image ||
              'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png'
            }
            alt={`Destaque da região de ${generation.main_region}`}
            loading="lazy"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/60 to-transparent flex items-end p-space-sm">
            <span className="text-on-primary font-label-sm text-label-sm font-semibold">
              Região de {generation.main_region}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

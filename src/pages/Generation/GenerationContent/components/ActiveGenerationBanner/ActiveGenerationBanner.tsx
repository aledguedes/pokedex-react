import type { IGenerationData } from '../../../Generation';

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];

interface ActiveGenerationBannerProps {
  generation: IGenerationData;
}

export function ActiveGenerationBanner({ generation }: ActiveGenerationBannerProps) {
  const romanId = ROMAN_NUMERALS[generation.id - 1] ?? String(generation.id);

  return (
    <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm mb-space-lg">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-sm">
          <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined text-[24px]">dataset</span>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-bold"
                id="active-gen-tag"
              >
                GEN {romanId}
              </span>

              <h2 className="font-title-md text-title-md text-on-surface" id="active-gen-title">
                Exibindo Pokémon da {generation.name} ({generation.main_region})
              </h2>
            </div>

            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {generation.total_species} espécies introduzidas nesta geração.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

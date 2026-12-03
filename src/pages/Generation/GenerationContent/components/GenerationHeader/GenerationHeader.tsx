interface GenerationHeaderProps {
  totalGenerations: number;
  totalSpecies: number;
  selectedGenerationId: number;
}

export function GenerationHeader({
  totalGenerations,
  totalSpecies,
  selectedGenerationId,
}: GenerationHeaderProps) {
  return (
    <div className="w-full max-w-7xl mx-auto px-margin pt-space-lg pb-space-md">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
        <div className="space-y-space-xs max-w-2xl">
          <div className="flex items-center gap-space-xs text-primary font-mono-id text-mono-id tracking-wider uppercase">
            <span className="material-symbols-outlined text-[16px]">public</span>
            <span>EXPLORAÇÃO REGIONAL</span>
          </div>

          <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
            Gerações Pokémon
          </h1>
        </div>

        <div className="flex items-center gap-space-md bg-surface-container-lowest p-space-sm rounded-xl shadow-sm self-start md:self-auto">
          <div className="px-space-sm text-center">
            <span className="block font-headline-sm text-headline-sm text-primary">
              {totalGenerations}
            </span>
            <span className="block font-label-sm text-label-sm text-on-surface-variant">
              Gerações
            </span>
          </div>

          <div className="w-px h-8 bg-surface-container-highest" />

          <div className="px-space-sm text-center">
            <span className="block font-headline-sm text-headline-sm text-on-surface">
              {totalSpecies}
            </span>
            <span className="block font-label-sm text-label-sm text-on-surface-variant">
              Espécies
            </span>
          </div>

          <div className="w-px h-8 bg-surface-container-highest" />

          <div className="px-space-sm text-center">
            <span className="block font-headline-sm text-headline-sm text-secondary">
              {28 + selectedGenerationId - 1}
            </span>
            <span className="block font-label-sm text-label-sm text-on-surface-variant">Anos</span>
          </div>
        </div>
      </div>
    </div>
  );
}

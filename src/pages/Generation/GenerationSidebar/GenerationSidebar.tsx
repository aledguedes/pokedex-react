import type { IGenerationData } from '../Generation';

interface GenerationSidebarProps {
  total_generations: number;
  total_species: number;
  loading: boolean;
  generation: IGenerationData[];
  selectedGeneration: number;
  onSelectGeneration: (generationId: number) => void;
}

export function GenerationSidebar({
  generation,
  total_generations,
  total_species,
  loading,
  selectedGeneration,
  onSelectGeneration,
}: GenerationSidebarProps) {
  return (
    <aside className="lg:col-span-3 lg:sticky lg:top-20 bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-2">
      <div className="px-2 pb-2 border-b border-surface-container flex items-center justify-between">
        <span className="font-mono-id text-[12px] text-primary uppercase">
          {total_generations} GERAÇÕES
        </span>
        <span className="font-body-sm text-on-surface-variant">{total_species} espécies</span>
      </div>
      {loading && <div>Loading...</div>}
      {generation.map((gen) => {
        const isSelected = gen.id === selectedGeneration;

        return (
          <div className="space-y-1" key={gen.id}>
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectGeneration(gen.id)}
              className={`mb-2 side-btn w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-primary-fixed/60 text-primary ring-1 ring-primary/20'
                  : 'hover:bg-surface-container-low text-on-surface'
              }`}
            >
              <div>
                <div className="font-title-md text-[14px] leading-tight capitalize">
                  {gen.main_region}
                </div>
                <div
                  className={`text-[11px] ${isSelected ? 'text-primary/80' : 'text-on-surface-variant'}`}
                >
                  • {gen.name}
                </div>
              </div>
              <span
                className={`font-mono-stat text-[12px] ${isSelected ? 'text-primary font-semibold' : 'text-on-surface-variant'}`}
              >
                {gen.total_species} espécies
              </span>
            </button>
          </div>
        );
      })}
    </aside>
  );
}

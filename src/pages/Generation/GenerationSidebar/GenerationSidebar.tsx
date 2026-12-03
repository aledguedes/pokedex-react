import type { IGenerationData } from '../Generation';

interface GenerationSidebarProps {
  total_generations: number;
  total_species: number;
  loading: boolean;
  generation: IGenerationData[];
}

export function GenerationSidebar({
  generation,
  total_generations,
  total_species,
  loading,
}: GenerationSidebarProps) {
  // const allGenerations = getAllGenerationList();
  function selectSideGen(gen: number) {
    console.log(`Selected generation: ${gen}`);
  }

  return (
    <aside className="lg:col-span-3 lg:sticky lg:top-20 bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-2">
      <div className="px-2 pb-2 border-b border-surface-container flex items-center justify-between">
        <span className="font-mono-id text-[12px] text-primary uppercase">
          {total_generations} GERAÇÕES
        </span>
        <span className="font-body-sm text-on-surface-variant">{total_species} espécies</span>
      </div>
      {loading && <div>Loading...</div>}
      {generation.map((gen, index) => (
        <div className="space-y-1" key={gen.name || index}>
          <button
            type="button"
            onClick={() => selectSideGen(index)}
            className="mb-2 side-btn w-full text-left px-3 py-2.5 rounded-lg hover:bg-surface-container-low text-on-surface flex items-center justify-between transition-colors"
          >
            <div>
              <div className="font-title-md text-[14px] leading-tight">{gen.main_region}</div>
              <div className="text-[11px] text-on-surface-variant">• {gen.name}</div>
            </div>
            <span className="font-mono-stat text-[12px] text-on-surface-variant">
              {gen.total_species} espécies
            </span>
          </button>
        </div>
      ))}
    </aside>
  );
}

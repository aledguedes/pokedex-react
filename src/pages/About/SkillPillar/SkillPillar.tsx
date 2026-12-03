import type { ISkillPillar } from '../../../core/types/about.types';

interface SkillPillarProps {
  skillPillars: ISkillPillar[];
}

export function SkillPillar({ skillPillars }: SkillPillarProps) {
  return (
    <div className="mb-space-xl">
      <div className="mb-space-lg">
        <span className="font-mono-id text-mono-id text-primary uppercase">
          SKILLS APLICADAS NO PROJETO
        </span>
        <h2 className="font-headline-md text-headline-md text-on-surface mt-1">
          O Que Este Projeto Demonstra na Prática
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
          Cada funcionalidade reúne uma entrega visível da aplicação à habilidade prática de
          front-end aplicada na sua construção.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {skillPillars.map((pillar) => (
          <div
            key={pillar.title}
            className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between"
          >
            <div>
              <div
                className={`w-12 h-12 rounded-xl ${pillar.iconBox} flex items-center justify-center mb-space-md`}
              >
                <span className="material-symbols-outlined text-[28px]">{pillar.icon}</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-space-xs">
                {pillar.title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {pillar.description}
              </p>
            </div>

            <div className="mt-space-md pt-space-sm border-t border-surface-container flex items-center justify-between gap-2">
              <span className="font-body-sm text-body-sm text-outline">Competência:</span>
              <span
                className={`px-2.5 py-0.5 rounded-full font-label-sm text-label-sm font-semibold ${pillar.badgeClass}`}
              >
                {pillar.skillLabel}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

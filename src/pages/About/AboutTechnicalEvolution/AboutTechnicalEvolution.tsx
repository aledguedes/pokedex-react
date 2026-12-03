import type { IArchitectureLayer } from '../../../core/types/about.types';

interface ArchitectureLayer {
  architectureLayers: IArchitectureLayer[];
}

export function AboutTechnicalEvolution({ architectureLayers }: ArchitectureLayer) {
  return (
    <section className="relative overflow-hidden bg-surface-container-lowest py-space-xl">
      <div className="absolute -right-20 -top-20 w-96 h-96 rounded-full bg-gradient-to-br from-primary-fixed/30 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute -left-16 bottom-0 w-80 h-80 rounded-full bg-secondary-fixed/20 blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-margin relative z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-xl">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-space-xs px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed mb-space-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-mono-id text-mono-id tracking-wider uppercase">
                CASE STUDY • VERSÃO 3.0 (REACT 19)
              </span>
            </div>

            <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mb-space-md">
              Sobre o Projeto &amp; Evolução Técnica
            </h1>

            <p className="font-body-lg text-body-lg text-on-surface-variant mb-space-lg leading-relaxed">
              Esta <strong>Pokédex Web (v3)</strong> marca a terceira etapa da minha evolução com a
              PokéAPI. Desenvolvida para revisar fundamentos e aprofundar conhecimentos em{' '}
              <strong>React 19</strong>, combina código escrito manualmente, componentização
              reutilizável e consumo estruturado da API REST.
            </p>

            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[16px] text-primary">code</span>
                React 19 + TypeScript
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[16px] text-secondary">api</span>
                PokéAPI REST v2
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[16px] text-tertiary">draw</span>
                Layout via Google Stitch
              </span>
            </div>
          </div>

          {/* Card de Destaque Visual / Camadas da Aplicação */}
          <div className="w-full lg:w-96 bg-surface-container-low rounded-xl p-space-lg shadow-md relative overflow-hidden">
            <div className="flex items-center justify-between mb-space-md">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <div className="w-3 h-3 rounded-full bg-secondary" />
                <div className="w-3 h-3 rounded-full bg-surface-container-highest" />
              </div>
              <span className="font-mono-id text-mono-id text-on-surface-variant">
                APP / ARCHITECTURE
              </span>
            </div>

            <div className="space-y-space-sm mb-space-md">
              {architectureLayers.map((layer, index) => (
                <div key={layer.name}>
                  <div className="bg-surface-container-lowest p-space-sm rounded-lg flex items-center justify-between shadow-sm">
                    <span className="font-label-sm text-label-sm text-on-surface font-semibold">
                      {layer.name}
                    </span>
                    <span className={`font-mono-stat text-mono-stat ${layer.accentClass}`}>
                      {layer.detail}
                    </span>
                  </div>
                  {index < architectureLayers.length - 1 && (
                    <div className="flex justify-center my-0.5">
                      <span className="material-symbols-outlined text-outline-variant text-[18px]">
                        south
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-space-sm bg-surface-container-highest/40 rounded-lg p-space-sm text-center">
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Estrutura pensada para facilitar manutenção, evolução de features e leitura de
                código.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

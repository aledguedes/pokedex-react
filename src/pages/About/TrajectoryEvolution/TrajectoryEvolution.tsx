import type { IProjectVersion } from '../../../core/types/about.types';

export function TrajectoryEvolution({ projectVersions }: { projectVersions: IProjectVersion[] }) {
  return (
    <div className="mb-space-xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
        <div>
          <span className="font-mono-id text-mono-id text-primary uppercase">
            TRAJETÓRIA &amp; EVOLUÇÃO
          </span>
          <h2 className="font-headline-md text-headline-md text-on-surface mt-1">
            Três Versões, Três Momentos de Aprendizado
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            A PokéAPI serviu como laboratório prático ao longo da minha evolução como desenvolvedor
            — comparando abordagens com framework, sem framework e na stack atual.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {projectVersions.map((item) => (
          <article
            key={item.version}
            className={`rounded-xl p-space-lg flex flex-col justify-between transition-all ${
              item.isCurrent
                ? 'bg-gradient-to-br from-primary-fixed/30 to-surface-container-lowest shadow-md ring-1 ring-primary/20'
                : 'bg-surface-container-lowest shadow-sm hover:shadow-md'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-space-md">
                <span
                  className={`px-2.5 py-1 rounded-full font-mono-id text-mono-id font-bold ${
                    item.isCurrent
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface'
                  }`}
                >
                  {item.version}
                </span>
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline">
                  {item.badge}
                </span>
              </div>

              <h3 className="font-headline-sm text-headline-sm text-on-surface">{item.title}</h3>
              <span className="block font-body-sm text-body-sm text-secondary font-semibold mt-0.5 mb-space-sm">
                {item.period}
              </span>

              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-space-md">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-space-lg">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded font-label-sm text-label-sm bg-surface-container text-on-surface-variant"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-space-sm border-t border-surface-container">
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between py-2 px-3 rounded-lg bg-surface-container hover:bg-primary-container text-on-surface hover:text-on-primary-container font-label-lg text-label-lg transition-colors"
                >
                  <span>Acessar versão {item.version}</span>
                  <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                </a>
              ) : (
                <div className="w-full inline-flex items-center justify-between py-2 px-3 rounded-lg bg-primary-fixed/50 text-primary font-label-lg text-label-lg">
                  <span>Você está navegando nesta versão</span>
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

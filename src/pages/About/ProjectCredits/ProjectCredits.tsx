export function ProjectCredits() {
  return (
    <div className="bg-surface-container-low rounded-xl p-space-lg text-on-surface-variant">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
        <div className="space-y-space-xs max-w-3xl">
          <div className="flex items-center gap-space-xs text-on-surface">
            <span className="material-symbols-outlined text-[18px] text-primary">copyright</span>
            <span className="font-title-md text-title-md">
              Créditos de Dados &amp; Propósito do Projeto
            </span>
          </div>
          <p className="font-body-sm text-body-sm leading-relaxed">
            Pokémon e os nomes dos personagens são marcas registradas de <strong>Nintendo</strong>,{' '}
            <strong>Creatures Inc.</strong> e <strong>GAME FREAK Inc.</strong> Este projeto tem fins
            educacionais e de portfólio, sem vínculo oficial com as marcas citadas.
          </p>
          <p className="font-body-sm text-body-sm leading-relaxed">
            Dados públicos fornecidos pela{' '}
            <a
              className="text-secondary underline hover:text-tertiary"
              href="https://pokeapi.co/"
              rel="noopener noreferrer"
              target="_blank"
            >
              PokéAPI
            </a>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 w-full sm:w-auto">
          <a
            href="https://github.com/aledguedes/pokedex-react"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-lowest hover:bg-surface text-on-surface font-label-sm text-label-sm font-semibold shadow-sm transition-colors"
          >
            <span className="material-symbols-outlined text-[16px] text-primary">code</span>
            <span>Repositório</span>
          </a>
          <a
            href="https://www.linkedin.com/in/alexandredguedes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-sm text-label-sm font-semibold shadow-sm transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">person</span>
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </div>
  );
}

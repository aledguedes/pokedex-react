export function HomeHeader() {
  return (
    <section className="pt-space-xl pb-space-lg flex flex-col md:flex-row md:items-end justify-between gap-space-md">
      <div className="flex flex-col gap-space-xs">
        <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary">
          Base de Dados Oficial
        </span>
        <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
          Catálogo Pokédex
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Explore criaturas, estatísticas e tipos elementais de todas as regiões conhecidas.
        </p>
      </div>
      <div className="flex items-center gap-space-sm bg-surface-container-low px-space-md py-space-sm rounded-full self-start md:self-auto">
        <span className="w-2 h-2 rounded-full bg-primary"></span>
        <span className="font-mono-stat text-mono-stat text-on-surface" id="pokemon-counter">
          Exibindo <strong className="font-semibold">12</strong> de{' '}
          <strong className="font-semibold">1.025</strong> Pokémon
        </span>
      </div>
    </section>
  );
}

import type { PokemonDetail as PokemonDetailType } from '../../../../core/types/pokemonDetail.types';

type PokemonOverviewProps = {
  pokemon: PokemonDetailType;
};

export function PokemonOverview({ pokemon }: PokemonOverviewProps) {
  const quickFacts = [
    {
      icon: 'straighten',
      label: 'Altura',
      value: `${(pokemon.physical.height / 10).toLocaleString('pt-BR', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })} m`,
    },
    {
      icon: 'scale',
      label: 'Peso',
      value: `${(pokemon.physical.weight / 10).toLocaleString('pt-BR', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })} kg`,
    },
    {
      icon: 'bolt',
      label: 'Base XP',
      value: pokemon.physical.baseExperience,
    },
    {
      icon: 'auto_fix_high',
      label: 'Taxa Captura',
      value: `${((pokemon.physical.captureRate / 255) * 100).toLocaleString('pt-BR', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })}%`,
    },
  ];

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm">
        {quickFacts.map((fact) => (
          <div
            key={fact.label}
            className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col items-center justify-center text-center"
          >
            <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant mb-1">
              <span className="material-symbols-outlined text-[18px]">{fact.icon}</span>
            </div>
            <span className="font-body-sm text-body-sm text-on-surface-variant">{fact.label}</span>
            <span className="font-headline-sm text-headline-sm text-on-surface mt-0.5">
              {fact.value}
            </span>
          </div>
        ))}
      </div>
      <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col gap-space-sm">
        <div className="flex items-center justify-between gap-space-sm">
          <span className="font-title-md text-title-md text-on-surface">
            Habilidades de Espécie
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {pokemon.abilities.length}{' '}
            {pokemon.abilities.length === 1 ? 'Identificada' : 'Identificadas'}
          </span>
        </div>
        <div className="flex flex-col gap-2">
          {pokemon.abilities.map((ability) => (
            <div
              key={ability.englishName}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-2.5 rounded-lg bg-surface-container-low"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    ability.isHidden ? 'bg-tertiary' : 'bg-primary'
                  }`}
                />
                <span className="font-label-lg text-label-lg text-on-surface">
                  {ability.name}
                  {ability.name.toLocaleLowerCase() !==
                    ability.englishName.toLocaleLowerCase() && ` (${ability.englishName})`}
                </span>
              </div>
              {ability.isHidden ? (
                <span className="self-start sm:self-auto px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-mono-id text-[11px] uppercase tracking-wider">
                  Oculta
                </span>
              ) : (
                ability.effect && (
                  <span className="font-body-sm text-body-sm text-on-surface-variant sm:text-right">
                    {ability.effect}
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

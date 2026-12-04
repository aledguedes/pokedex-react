import type { PokemonDetail as PokemonDetailType } from '../../../../core/types/pokemonDetail.types';
import { getPokemonTypeBadgeClass } from '../../../../core/util/pokemon-summary';
import { pokemonTypeTranslations } from '../../../../core/util/pokemon-translations';

type PokemonEvolutionProps = {
  pokemon: PokemonDetailType;
};

function formatTrigger(trigger: string | null): string {
  if (!trigger) return '';

  const triggers: Record<string, string> = {
    'level-up': 'Subida de nível',
    trade: 'Troca',
    'use-item': 'Uso de item',
    shed: 'Condição especial',
    spin: 'Girar',
    'three-critical-hits': 'Três acertos críticos',
    'take-damage': 'Receber dano',
    other: 'Condição especial',
    'agile-style-move': 'Movimento no estilo ágil',
    'strong-style-move': 'Movimento no estilo forte',
    'recoil-damage': 'Dano de recuo',
  };

  return triggers[trigger] ?? trigger;
}

function formatMultiplier(multiplier: number): string {
  return `${multiplier}x`;
}

export function PokemonEvolution({ pokemon }: PokemonEvolutionProps) {
  const { stages } = pokemon.evolution;
  const { weaknesses, resistances, immunities } = pokemon.battleEffectiveness;

  return (
    <div
      className={`
      flex gap-space-md
      ${stages.length <= 2 ? 'flex-col lg:flex-row' : 'flex-col'}
    `}
    >
      {/* Cadeia evolutiva */}
      <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md flex-1 min-w-0">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]">account_tree</span>

            <h2 className="font-headline-sm text-headline-sm text-on-surface">Cadeia Evolutiva</h2>
          </div>

          <span className="font-mono-id text-mono-id text-on-surface-variant whitespace-nowrap">
            {stages.length} {stages.length === 1 ? 'Fase Detectada' : 'Fases Detectadas'}
          </span>
        </div>

        {stages.length > 0 ? (
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-space-sm pt-space-xs">
            {stages.map((stage, index) => {
              const isCurrent = stage.id === pokemon.identification.id;
              const nextStage = stages[index + 1];

              return (
                <div key={stage.id} className="contents">
                  {/* Pokémon */}
                  <div
                    className={`
                      relative flex flex-col items-center justify-center
                      flex-1 min-w-0 p-space-md rounded-xl
                      transition-colors
                      ${
                        isCurrent
                          ? 'bg-primary-fixed/20 shadow-md'
                          : 'bg-surface-container-low hover:bg-surface-container'
                      }
                    `}
                  >
                    {isCurrent && (
                      <div className="absolute -top-2.5 px-2.5 py-0.5 rounded-full bg-primary text-on-primary font-mono-id text-[11px] font-bold tracking-wide uppercase shadow-sm">
                        Atual
                      </div>
                    )}

                    <span
                      className={`
                        font-mono-id text-mono-id
                        ${isCurrent ? 'text-primary font-bold' : 'text-on-surface-variant'}
                      `}
                    >
                      #{String(stage.id).padStart(3, '0')}
                    </span>

                    <div className="w-24 h-24 my-2 flex items-center justify-center">
                      {stage.image && (
                        <img
                          className="w-20 h-20 object-contain transition-transform duration-300 hover:scale-110"
                          src={stage.image}
                          alt={stage.name}
                          loading="lazy"
                        />
                      )}
                    </div>

                    <span
                      className={`
                        font-title-md text-title-md text-center font-semibold
                        ${isCurrent ? 'text-primary' : 'text-on-surface'}
                      `}
                    >
                      {stage.name.charAt(0).toUpperCase() + stage.name.slice(1)}
                    </span>

                    <div className="flex flex-wrap justify-center gap-1 mt-1.5">
                      {stage.types.map((type) => (
                        <span
                          key={type}
                          className={`px-2 py-0.5 rounded-full font-normal font-label-sm text-[10px] uppercase ${getPokemonTypeBadgeClass(type)}`}
                        >
                          {pokemonTypeTranslations[type] ?? type}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Condição para a próxima evolução */}
                  {nextStage && (
                    <div className="flex flex-row md:flex-col items-center justify-center text-center gap-1 py-2 md:py-0">
                      <span className="material-symbols-outlined text-primary text-[20px]">
                        {'trending_flat'}
                      </span>

                      <div className="flex flex-col">
                        {nextStage.minLevel !== null && (
                          <span className="font-label-sm text-label-sm text-on-surface-variant font-semibold">
                            Nível {nextStage.minLevel}
                          </span>
                        )}

                        {nextStage.trigger && (
                          <span className="font-body-sm text-[11px] text-on-surface-variant">
                            {formatTrigger(nextStage.trigger)}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-body-sm text-on-surface-variant">
            Não há informações sobre a cadeia evolutiva deste Pokémon.
          </p>
        )}
      </div>

      {/* Eficácia em batalha */}
      <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-sm flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
          <h3 className="font-title-md text-title-md text-on-surface">Eficácia em Batalha</h3>

          <span className="font-body-sm text-body-sm text-on-surface-variant">
            Multiplicadores de dano recebido
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md pt-2">
          {/* Fraquezas */}
          <div className="flex flex-col gap-2">
            <span className="font-label-sm text-label-sm text-error font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">warning</span>
              Fraquezas
            </span>

            <div className="flex flex-wrap gap-2">
              {weaknesses.length > 0 ? (
                weaknesses.map((weakness) => (
                  <div
                    key={weakness.name}
                    className={`
                      flex items-center gap-1.5 px-2.5 py-1 rounded
                      font-label-sm text-label-sm
                      ${
                        weakness.multiplier >= 4
                          ? 'bg-error-container text-on-error-container'
                          : 'bg-surface-container-high text-on-surface'
                      }
                    `}
                  >
                    <span className="font-semibold">{pokemonTypeTranslations[weakness.name]}</span>

                    <span className="font-mono-stat font-bold text-[12px]">
                      {formatMultiplier(weakness.multiplier)}
                    </span>
                  </div>
                ))
              ) : (
                <span className="text-body-sm text-on-surface-variant">
                  Nenhuma fraqueza identificada.
                </span>
              )}
            </div>
          </div>

          {/* Resistências e imunidades */}
          <div className="flex flex-col gap-2">
            <span className="font-label-sm text-label-sm text-secondary font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">shield</span>
              Resistências e Imunidades
            </span>

            <div className="flex flex-wrap gap-2">
              {resistances.map((resistance) => (
                <div
                  key={resistance.name}
                  className="flex items-center text-capitalize gap-1.5 px-2.5 py-1 rounded bg-surface-container-high text-on-surface font-label-sm text-label-sm"
                >
                  <span>{pokemonTypeTranslations[resistance.name]}</span>

                  <span className="font-mono-stat font-bold text-[12px]">
                    {formatMultiplier(resistance.multiplier)}
                  </span>
                </div>
              ))}

              {immunities.map((immunity) => (
                <div
                  key={immunity}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm"
                >
                  <span className="font-semibold">{pokemonTypeTranslations[immunity]}</span>

                  <span className="font-mono-stat font-bold text-[12px]">0x (Imune)</span>
                </div>
              ))}

              {resistances.length === 0 && immunities.length === 0 && (
                <span className="text-body-sm text-on-surface-variant">
                  Nenhuma resistência ou imunidade identificada.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

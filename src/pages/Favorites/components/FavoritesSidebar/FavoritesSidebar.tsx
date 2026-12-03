import { SVG_CIRCUMFERENCE_SCALE, type TypeStat } from '../../../../core/util/favorites-stats';

interface FavoritesSidebarProps {
  totalFavorites: number;
  typeStats: TypeStat[];
}

export function FavoritesSidebar({ totalFavorites, typeStats }: FavoritesSidebarProps) {
  return (
    <aside className="lg:col-span-4 flex flex-col gap-space-lg">
      {/* Composição da Coleção */}
      <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-title-md text-title-md text-on-surface">Composição da Coleção</span>
          <span className="font-label-sm text-label-sm text-primary font-bold uppercase">
            {totalFavorites} {totalFavorites === 1 ? 'Espécie' : 'Espécies'}
          </span>
        </div>

        {totalFavorites > 0 ? (
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-space-md">
            <div className="w-24 h-24 relative flex items-center justify-center shrink-0">
              <svg className="w-24 h-24 -rotate-90" viewBox="0 0 36 36">
                <circle
                  className="text-surface-container"
                  cx="18"
                  cy="18"
                  fill="none"
                  r="14"
                  stroke="currentColor"
                  strokeWidth="3.5"
                />
                {typeStats.map((stat) => {
                  const dashArray = `${stat.percentage} ${Math.max(0, SVG_CIRCUMFERENCE_SCALE - stat.percentage)}`;
                  const dashOffset = -stat.offset;

                  return (
                    <circle
                      key={stat.key}
                      cx="18"
                      cy="18"
                      fill="none"
                      r="14"
                      stroke={stat.color}
                      strokeDasharray={dashArray}
                      strokeDashoffset={dashOffset}
                      strokeWidth="3.5"
                    />
                  );
                })}
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="font-headline-sm text-headline-sm leading-none text-on-surface font-bold">
                  {totalFavorites}
                </span>
                <span className="font-body-sm text-[10px] text-on-surface-variant">Salvos</span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 w-full font-body-sm text-body-sm">
              {typeStats.map((stat) => (
                <div key={stat.key} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-on-surface min-w-0 truncate">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: stat.color }}
                    />
                    <span className="truncate">{stat.label}</span>
                  </span>
                  <span className="font-mono-stat text-mono-stat text-on-surface-variant shrink-0">
                    {stat.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Adicione Pokémon aos favoritos para visualizar a distribuição de tipos.
          </p>
        )}

        <div className="bg-surface p-space-sm rounded-lg flex items-center gap-space-sm text-on-surface-variant font-body-sm text-body-sm">
          <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">
            info
          </span>
          <span>Limite sugerido de até 6 membros para formação de equipe competitiva.</span>
        </div>
      </div>

      {/* Persistência Local */}
      <div className="bg-surface-container-low p-space-lg rounded-xl flex items-start gap-space-sm">
        <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
          verified_user
        </span>
        <div className="flex flex-col gap-0.5">
          <span className="font-title-md text-title-md text-on-surface">
            Persistência Automática
          </span>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Suas escolhas são preservadas automaticamente neste navegador.
          </p>
        </div>
      </div>
    </aside>
  );
}

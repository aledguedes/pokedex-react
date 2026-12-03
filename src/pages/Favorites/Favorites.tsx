import { useEffect, useMemo, useState } from 'react';
import { Cards } from '../../components/Cards/Cards';
import { useFavorites } from '../../core/hooks/useFavorites';

const ITEMS_PER_PAGE = 20;
const SVG_CIRCUMFERENCE_SCALE = 100;

type ViewMode = 'grid' | 'list';

interface TypeStat {
  key: string;
  label: string;
  count: number;
  percentage: number;
  offset: number;
  color: string;
}

const TYPE_COLOR_MAP: Record<string, { label: string; color: string }> = {
  electric: { label: 'Elétrico', color: '#eed535' },
  elétrico: { label: 'Elétrico', color: '#eed535' },
  fire: { label: 'Fogo', color: '#dd3107' },
  fogo: { label: 'Fogo', color: '#dd3107' },
  flying: { label: 'Voador', color: '#0058be' },
  voador: { label: 'Voador', color: '#0058be' },
  ghost: { label: 'Fantasma', color: '#5e2b6e' },
  fantasma: { label: 'Fantasma', color: '#5e2b6e' },
  poison: { label: 'Venenoso', color: '#9b59b6' },
  venenoso: { label: 'Venenoso', color: '#9b59b6' },
  fighting: { label: 'Lutador', color: '#893806' },
  lutador: { label: 'Lutador', color: '#893806' },
  steel: { label: 'Aço', color: '#916f68' },
  aço: { label: 'Aço', color: '#916f68' },
  water: { label: 'Água', color: '#0072e4' },
  água: { label: 'Água', color: '#0072e4' },
  grass: { label: 'Planta', color: '#2e7d32' },
  planta: { label: 'Planta', color: '#2e7d32' },
};

function getTypeStyle(rawType: string) {
  const normalized = rawType.toLowerCase().trim();
  if (TYPE_COLOR_MAP[normalized]) {
    return TYPE_COLOR_MAP[normalized];
  }
  return {
    label: rawType,
    color: '#916f68',
  };
}

export function Component() {
  const { favorites, toggleFavorite } = useFavorites();

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const term = search.toLowerCase().replace('#', '').trim();

  const filtered = useMemo(() => {
    return favorites.filter((pokemon) => {
      if (!term) return true;
      const normalizedId = String(pokemon.id).toLowerCase().replace(/^0+/, '');
      const normalizedTerm = term.replace(/^0+/, '');
      return (
        pokemon.name.toLowerCase().includes(term) ||
        String(pokemon.id).toLowerCase() === term ||
        normalizedId === normalizedTerm
      );
    });
  }, [favorites, term]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const visible = useMemo(
    () => filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE),
    [filtered, currentPage],
  );

  const typeStats = useMemo<TypeStat[]>(() => {
    if (favorites.length === 0) return [];

    const counts = new Map<string, { label: string; count: number; color: string }>();

    for (const pokemon of favorites) {
      const types = Array.isArray(pokemon.types)
        ? pokemon.types.map((t: unknown) =>
            typeof t === 'string'
              ? t
              : ((t as { type?: { name?: string }; name?: string })?.type?.name ??
                (t as { name?: string })?.name ??
                ''),
          )
        : [];

      const validTypes = types.filter(Boolean);
      const targetTypes = validTypes.length > 0 ? validTypes : ['Outros'];

      for (const rawType of targetTypes) {
        const { label, color } = getTypeStyle(rawType);
        const key = label.toLowerCase();
        const existing = counts.get(key);
        if (existing) {
          existing.count += 1;
        } else {
          counts.set(key, { label, count: 1, color });
        }
      }
    }

    const totalWeight = Array.from(counts.values()).reduce((acc, item) => acc + item.count, 0);

    const sortedStats = Array.from(counts.entries())
      .map(([, item]) => ({
        label: item.label,
        count: item.count,
        percentage: totalWeight > 0 ? Math.round((item.count / totalWeight) * 100) : 0,
        color: item.color,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 4);

    return sortedStats.reduce<TypeStat[]>((acc, item, index) => {
      const offset = acc.reduce((sum, prev) => sum + prev.percentage, 0);
      acc.push({
        key: `${item.label.toLowerCase()}-${index}`,
        label: item.label,
        count: item.count,
        percentage: item.percentage,
        offset,
        color: item.color,
      });
      return acc;
    }, []);
  }, [favorites]);

  const handleClearAll = () => {
    if (favorites.length === 0) return;
    const confirmed = window.confirm(
      'Tem certeza de que deseja limpar todos os favoritos da sua lista local?',
    );
    if (!confirmed) return;

    favorites.forEach((pokemon) => {
      toggleFavorite(pokemon);
    });

    setPage(1);
    setToastMessage('Todos os favoritos foram removidos.');
  };

  return (
    <div className="max-w-7xl mx-auto px-margin py-space-lg w-full flex flex-col gap-space-xl">
      {/* Cabeçalho e Toolbar */}
      <header className="flex flex-col gap-space-lg">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-md">
          <div className="flex flex-col gap-space-xs max-w-2xl">
            <div className="flex items-center gap-space-xs">
              <span className="w-2 h-2 rounded-full bg-primary inline-block" />
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">
                Coleção pessoal
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Meus Favoritos
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Pokémon salvos neste navegador. A lista permanece disponível mesmo sem uma conta.
            </p>
          </div>

          {favorites.length > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="self-start sm:self-auto flex items-center gap-space-xs px-space-md py-space-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-all shadow-sm cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">delete_sweep</span>
              <span className="font-label-lg text-label-lg">Limpar todos os favoritos</span>
            </button>
          )}
        </div>

        {/* Barra de Resumo, Busca e Alternância de Visualização */}
        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-sm">
            <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary shrink-0">
              <span
                className="material-symbols-outlined text-[22px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                favorite
              </span>
            </div>
            <div>
              <div className="flex items-center gap-space-xs">
                <span className="font-title-md text-title-md text-on-surface">
                  {favorites.length} {favorites.length === 1 ? 'Pokémon' : 'Pokémon'}
                </span>
                <span className="font-body-md text-body-md text-on-surface-variant">
                  salvos localmente
                </span>
              </div>
              <span className="font-body-sm text-body-sm text-outline">
                Sincronizado com armazenamento local
              </span>
            </div>
          </div>

          <div className="flex items-center gap-space-sm flex-1 max-w-md">
            <div className="relative w-full flex items-center">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px] pointer-events-none">
                search
              </span>
              <input
                type="text"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Buscar favorito por nome ou ID..."
                className="w-full pl-10 pr-16 py-2.5 rounded-lg bg-surface text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setPage(1);
                  }}
                  className="absolute right-2.5 text-body-sm font-label-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                >
                  Limpar
                </button>
              )}
            </div>

            <div className="flex items-center bg-surface-container-low rounded-lg p-1 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                title="Grade de Cards"
                aria-label="Visualizar em grade"
                className={`px-2.5 py-1.5 rounded-md transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-surface-container-lowest text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">grid_view</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                title="Visualização em Lista"
                aria-label="Visualizar em lista"
                className={`px-2.5 py-1.5 rounded-md transition-all cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-surface-container-lowest text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">view_agenda</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal: Grade/Lista (8 colunas) + Sidebar (4 colunas) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        <section className="lg:col-span-8 flex flex-col gap-space-md">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline">
              {viewMode === 'grid' ? 'Grade Ativa' : 'Lista Ativa'}
            </span>
            <span className="font-mono-stat text-mono-stat text-outline">
              Exibindo {visible.length} de {filtered.length}{' '}
              {filtered.length === 1 ? 'item' : 'itens'}
            </span>
          </div>

          {visible.length > 0 ? (
            <>
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 gap-gutter'
                    : 'flex flex-col gap-space-md'
                }
              >
                {visible.map((pokemon) => (
                  <Cards key={pokemon.id} pokemon={pokemon} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-space-md pt-space-sm">
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => setPage(currentPage - 1)}
                    className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Anterior
                  </button>
                  <span className="font-mono-stat text-mono-stat text-on-surface">
                    Página {currentPage} de {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() => setPage(currentPage + 1)}
                    className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Próxima
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="bg-surface-container-lowest p-space-xl rounded-xl shadow-sm flex flex-col items-center text-center gap-space-md">
              <div className="w-24 h-24 rounded-full bg-surface-container-low flex items-center justify-center p-3">
                <svg className="w-16 h-16 text-outline-variant" fill="none" viewBox="0 0 64 64">
                  <circle
                    cx="32"
                    cy="32"
                    fill="none"
                    r="28"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <line stroke="currentColor" strokeWidth="4" x1="4" x2="60" y1="32" y2="32" />
                  <circle
                    cx="32"
                    cy="32"
                    fill="#ffffff"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <circle cx="32" cy="32" fill="currentColor" r="4" />
                  <path
                    d="M 20 18 Q 32 10 44 18"
                    opacity="0.4"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>

              <div className="flex flex-col gap-1 max-w-md">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  {favorites.length === 0
                    ? 'Nenhum Pokémon favoritado ainda'
                    : 'Nenhum favorito encontrado para essa busca'}
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {favorites.length === 0
                    ? 'Quando você favoritar Pokémon navegando pela lista ou detalhe, eles aparecerão catalogados aqui para consulta rápida.'
                    : 'Tente buscar por outro nome ou número de ID, ou limpe o filtro atual.'}
                </p>
              </div>

              {favorites.length === 0 ? (
                <a
                  href="/"
                  className="inline-flex items-center justify-center gap-space-xs py-2.5 px-space-lg rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg shadow-sm transition-all"
                >
                  <span className="material-symbols-outlined text-[18px]">travel_explore</span>
                  <span>Explorar Catálogo</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setPage(1);
                  }}
                  className="inline-flex items-center justify-center gap-space-xs py-2 px-space-md rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg transition-colors cursor-pointer"
                >
                  Limpar busca
                </button>
              )}
            </div>
          )}
        </section>

        {/* Sidebar Contextual */}
        <aside className="lg:col-span-4 flex flex-col gap-space-lg">
          {/* Composição da Coleção */}
          <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <span className="font-title-md text-title-md text-on-surface">
                Composição da Coleção
              </span>
              <span className="font-label-sm text-label-sm text-primary font-bold uppercase">
                {favorites.length} {favorites.length === 1 ? 'Espécie' : 'Espécies'}
              </span>
            </div>

            {favorites.length > 0 ? (
              <div className="flex items-center gap-space-md">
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
                      {favorites.length}
                    </span>
                    <span className="font-body-sm text-[10px] text-on-surface-variant">Salvos</span>
                  </div>
                </div>

                <div className="flex flex-col gap-1 w-full font-body-sm text-body-sm">
                  {typeStats.map((stat) => (
                    <div key={stat.key} className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-on-surface">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: stat.color }}
                        />
                        {stat.label}
                      </span>
                      <span className="font-mono-stat text-mono-stat text-on-surface-variant">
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
          <div className="bg-surface-container-low p-space-md rounded-xl flex items-start gap-space-sm">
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
      </div>

      {/* Toast de Feedback */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 right-6 z-50 bg-inverse-surface text-inverse-on-surface px-space-md py-space-sm rounded-lg shadow-lg flex items-center gap-space-sm transition-all duration-300 ${
          toastMessage
            ? 'translate-y-0 opacity-100'
            : 'translate-y-24 opacity-0 pointer-events-none'
        }`}
      >
        <span className="material-symbols-outlined text-primary-fixed text-[20px]">
          check_circle
        </span>
        <span className="font-body-md text-body-md">{toastMessage}</span>
      </div>
    </div>
  );
}

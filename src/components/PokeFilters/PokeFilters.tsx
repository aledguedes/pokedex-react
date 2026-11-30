export function PokeFilters() {
  return (
    <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mb-space-xl flex flex-col gap-space-md">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-space-md">
        <div className="relative flex-1 flex items-center bg-surface-container-low rounded-lg px-space-md py-2.5 focus-within:bg-surface-container transition-colors">
          <span className="material-symbols-outlined text-on-surface-variant mr-space-sm">
            search
          </span>
          <input
            className="w-full bg-transparent font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none"
            id="search-input"
            placeholder="Buscar por nome ou ID (ex: Pikachu, #025)..."
            type="text"
          />
          <button
            aria-label="Limpar busca"
            className="hidden text-on-surface-variant hover:text-on-surface transition-colors ml-space-xs"
            id="clear-search"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-space-sm">
          <div className="relative flex items-center bg-surface-container-low rounded-lg px-space-md py-2.5">
            <span className="material-symbols-outlined text-on-surface-variant text-[18px] mr-space-xs">
              category
            </span>
            <select
              className="bg-transparent font-label-lg text-label-lg text-on-surface focus:outline-none cursor-pointer pr-space-sm"
              id="type-filter"
            >
              <option value="all">Tipo: Todos</option>
              <option value="Planta">Planta</option>
              <option value="Fogo">Fogo</option>
              <option value="Água">Água</option>
              <option value="Elétrico">Elétrico</option>
              <option value="Normal">Normal</option>
              <option value="Fantasma">Fantasma</option>
              <option value="Dragão">Dragão</option>
              <option value="Psíquico">Psíquico</option>
              <option value="Lutador">Lutador</option>
            </select>
          </div>
          <div className="relative flex items-center bg-surface-container-low rounded-lg px-space-md py-2.5">
            <span className="material-symbols-outlined text-on-surface-variant text-[18px] mr-space-xs">
              public
            </span>
            <select
              className="bg-transparent font-label-lg text-label-lg text-on-surface focus:outline-none cursor-pointer pr-space-sm"
              id="gen-filter"
            >
              <option value="all">Todas as Gerações</option>
              <option value="1">Geração I (Kanto)</option>
              <option value="2">Geração II (Johto)</option>
              <option value="3">Geração III (Hoenn)</option>
              <option value="4">Geração IV (Sinnoh)</option>
            </select>
          </div>
          <div className="relative flex items-center bg-surface-container-low rounded-lg px-space-md py-2.5">
            <span className="material-symbols-outlined text-on-surface-variant text-[18px] mr-space-xs">
              sort
            </span>
            <select
              className="bg-transparent font-label-lg text-label-lg text-on-surface focus:outline-none cursor-pointer pr-space-sm"
              id="sort-filter"
            >
              <option value="id-asc">ID: Menor para Maior</option>
              <option value="id-desc">ID: Maior para Menor</option>
              <option value="name-asc">Nome: A – Z</option>
            </select>
          </div>
          <button
            className="font-label-lg text-label-lg text-primary hover:text-on-primary hover:bg-primary px-space-md py-2.5 rounded-lg transition-colors cursor-pointer"
            id="clear-filters"
            type="button"
          >
            Limpar filtros
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
        <span className="font-label-sm text-label-sm text-on-surface-variant mr-space-xs">
          Filtros rápidos:
        </span>
        <button
          className="quick-type-btn px-3 py-1 rounded-full font-label-sm text-label-sm bg-primary text-on-primary transition-colors cursor-pointer"
          data-quick-type="all"
          type="button"
        >
          Todos
        </button>
        <button
          className="quick-type-btn px-3 py-1 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
          data-quick-type="Planta"
          type="button"
        >
          Planta
        </button>
        <button
          className="quick-type-btn px-3 py-1 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
          data-quick-type="Fogo"
          type="button"
        >
          Fogo
        </button>
        <button
          className="quick-type-btn px-3 py-1 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
          data-quick-type="Água"
          type="button"
        >
          Água
        </button>
        <button
          className="quick-type-btn px-3 py-1 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
          data-quick-type="Elétrico"
          type="button"
        >
          Elétrico
        </button>
        <button
          className="quick-type-btn px-3 py-1 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
          data-quick-type="Psíquico"
          type="button"
        >
          Psíquico
        </button>
      </div>
    </section>
  );
}

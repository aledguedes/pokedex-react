export function DetailHeader() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-space-md mb-space-lg bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
      <div className="flex items-center gap-space-sm w-full md:w-auto justify-between md:justify-start">
        <a
          className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-on-surface hover:text-primary transition-colors py-1.5 px-3 rounded-lg bg-surface-container-low hover:bg-surface-container"
          href="#"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>Voltar ao Catálogo</span>
        </a>
        <div className="flex items-center gap-1.5 md:hidden">
          <button
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-primary-fixed text-primary transition-all"
            id="mobileFavBtn"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              //   style="font-variation-settings: 'FILL' 1;"
            >
              favorite
            </span>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center gap-space-sm w-full md:w-auto">
        <a
          className="flex items-center gap-space-xs px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container transition-all group"
          href="#"
        >
          <span className="material-symbols-outlined text-on-surface-variant group-hover:-translate-x-0.5 transition-transform text-[18px]">
            chevron_left
          </span>
          <span className="font-mono-id text-mono-id text-on-surface-variant">#005</span>
          <span className="font-label-sm text-label-sm text-on-surface hidden sm:inline">
            Charmeleon
          </span>
        </a>
        <div className="px-3 py-1 rounded-full bg-primary text-on-primary font-mono-id text-mono-id shadow-sm">
          #006 Atual
        </div>
        <a
          className="flex items-center gap-space-xs px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container transition-all group"
          href="#"
        >
          <span className="font-mono-id text-mono-id text-on-surface-variant">#007</span>
          <span className="font-label-sm text-label-sm text-on-surface hidden sm:inline">
            Squirtle
          </span>
          <span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-0.5 transition-transform text-[18px]">
            chevron_right
          </span>
        </a>
      </div>

      <div className="hidden md:flex items-center gap-space-sm">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>PokéAPI v2 Synced</span>
        </div>
        <button
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-fixed text-primary font-label-sm text-label-sm transition-transform active:scale-95"
          id="desktopFavBtn"
        >
          <span
            className="material-symbols-outlined text-[18px]"
            // style="font-variation-settings: 'FILL' 1;"
          >
            favorite
          </span>
          <span id="favText">Favoritado</span>
        </button>
      </div>
    </div>
  );
}

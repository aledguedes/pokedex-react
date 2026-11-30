import React from 'react';

interface PokemonDetailErrorProps {
  title?: string;
  message?: string;
  statusCode?: string | number;
  onRetry?: () => void;
  onBackToCatalog?: () => void;
}

export function PokemonDetailError({
  title = 'Não foi possível carregar os dados',
  message = 'Ocorreu uma falha ao comunicar com a PokéAPI ou o Pokémon solicitado não foi encontrado. Tente novamente em instantes.',
  statusCode,
  onRetry,
  onBackToCatalog,
}: PokemonDetailErrorProps) {
  return (
    <div className="w-full min-h-screen bg-[#f7f9fb] text-[#191c1e] pt-16 flex flex-col">
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-4 flex flex-col">
        {/* Barra Superior Contextual (mantém a navegação acessível mesmo em erro) */}
        <div className="flex items-center justify-between gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm">
          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex items-center gap-2 font-semibold text-sm text-[#191c1e] hover:text-[#b22200] transition-colors py-1.5 px-3 rounded-lg bg-[#f2f4f6] hover:bg-[#eceef0]"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>Voltar ao Catálogo</span>
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffdad6] text-[#93000a] text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#ba1a1a]" />
            <span>{statusCode ? `Erro ${statusCode}` : 'Falha na Sincronização'}</span>
          </div>
        </div>

        {/* Card Central de Erro no Mesmo Padrão Clean */}
        <div className="flex-1 flex items-center justify-center py-6">
          <div className="relative w-full max-w-xl bg-white rounded-2xl p-8 sm:p-10 shadow-sm overflow-hidden flex flex-col items-center text-center">
            {/* Auras sutis coerentes com o tema */}
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#ffdad6] opacity-45 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#ffdad3] opacity-35 blur-3xl pointer-events-none" />

            {/* Ícone de Alerta */}
            <div className="relative z-10 w-16 h-16 rounded-2xl bg-[#ffdad6] text-[#ba1a1a] flex items-center justify-center mb-5 shadow-xs">
              <span className="material-symbols-outlined text-[32px]">wifi_off</span>
            </div>

            {statusCode && (
              <span className="relative z-10 font-mono text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#f2f4f6] text-[#5c4039] mb-3">
                Código {statusCode}
              </span>
            )}

            <h1 className="relative z-10 text-2xl sm:text-[28px] font-bold tracking-tight text-[#191c1e] leading-tight">
              {title}
            </h1>

            <p className="relative z-10 mt-3 text-sm text-[#5c4039] leading-relaxed max-w-md">
              {message}
            </p>

            {/* Bloco auxiliar discreto */}
            <div className="relative z-10 w-full mt-6 p-3.5 rounded-xl bg-[#f2f4f6] flex items-center justify-center gap-2 text-xs text-[#5c4039]">
              <span className="material-symbols-outlined text-[16px] text-[#b22200]">info</span>
              <span>Verifique sua conexão ou tente buscar outro Pokémon no catálogo.</span>
            </div>

            {/* Ações */}
            <div className="relative z-10 mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#b22200] hover:bg-[#dd3107] text-white text-sm font-semibold transition-all active:scale-[0.98] shadow-sm"
                >
                  <span className="material-symbols-outlined text-[18px]">refresh</span>
                  <span>Tentar novamente</span>
                </button>
              )}

              {onBackToCatalog && (
                <button
                  type="button"
                  onClick={onBackToCatalog}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#f2f4f6] hover:bg-[#eceef0] text-[#191c1e] text-sm font-semibold transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">grid_view</span>
                  <span>Ir para o catálogo</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

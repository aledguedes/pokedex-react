import React from 'react';

export function PokemonDetailSkeleton() {
  return (
    <div className="w-full min-h-screen bg-[#f7f9fb] pt-16 animate-pulse">
      {/* Header Fixo (Opcional, caso o header também carregue) */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#f7f9fb]/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-16 max-w-7xl mx-auto px-6 flex items-center justify-between gap-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-200" />
            <div className="w-24 h-6 rounded-md bg-slate-200" />
          </div>
          <div className="hidden md:flex items-center gap-6">
            <div className="w-14 h-5 rounded bg-slate-200" />
            <div className="w-20 h-5 rounded bg-slate-200" />
            <div className="w-20 h-5 rounded bg-slate-200" />
            <div className="w-14 h-5 rounded bg-slate-200" />
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-200" />
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="w-full max-w-7xl mx-auto px-6 py-4">
        {/* Barra Superior de Navegação Contextual */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm">
          {/* Botão Voltar */}
          <div className="flex items-center justify-between w-full md:w-auto">
            <div className="w-40 h-9 rounded-lg bg-slate-200" />
            <div className="w-9 h-9 rounded-lg bg-slate-200 md:hidden" />
          </div>

          {/* Navegação Rápida (#005 -> #006 -> #007) */}
          <div className="flex items-center justify-center gap-2 w-full md:w-auto">
            <div className="w-24 sm:w-32 h-9 rounded-lg bg-slate-200" />
            <div className="w-24 h-8 rounded-full bg-slate-300" />
            <div className="w-24 sm:w-32 h-9 rounded-lg bg-slate-200" />
          </div>

          {/* Ações à Direita */}
          <div className="hidden md:flex items-center gap-2">
            <div className="w-32 h-7 rounded-full bg-slate-200" />
            <div className="w-28 h-8 rounded-lg bg-slate-200" />
          </div>
        </div>

        {/* Grid Principal (Bento Layout: 5 colunas à esquerda, 7 à direita) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Coluna Esquerda (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Card Principal da Arte e Descrição */}
            <div className="bg-white rounded-xl p-6 shadow-sm flex flex-col items-center">
              {/* Linha de Metadados (#ID e Categoria) */}
              <div className="w-full flex items-center justify-between">
                <div className="w-14 h-7 rounded-full bg-slate-200" />
                <div className="w-32 h-7 rounded-full bg-slate-200" />
              </div>

              {/* Placeholder da Imagem do Pokémon */}
              <div className="w-full flex justify-center py-6">
                <div className="w-56 h-56 md:w-64 md:h-64 rounded-full bg-slate-200" />
              </div>

              {/* Badges de Tipo */}
              <div className="flex items-center justify-center gap-2 mt-1">
                <div className="w-24 h-7 rounded-full bg-slate-200" />
                <div className="w-24 h-7 rounded-full bg-slate-200" />
              </div>

              {/* Caixa de Descrição (Flavor Text) */}
              <div className="mt-4 p-4 bg-[#f2f4f6] rounded-lg w-full space-y-2">
                <div className="h-3.5 bg-slate-200 rounded w-5/6 mx-auto" />
                <div className="h-3.5 bg-slate-200 rounded w-full mx-auto" />
                <div className="h-3.5 bg-slate-200 rounded w-3/4 mx-auto" />
              </div>
            </div>

            {/* Grid de Especificações (Altura, Peso, Base XP, Taxa Captura) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[...Array(4)].map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center justify-center gap-2"
                >
                  <div className="w-8 h-8 rounded-full bg-slate-200" />
                  <div className="w-12 h-3 rounded bg-slate-200" />
                  <div className="w-16 h-5 rounded bg-slate-300" />
                </div>
              ))}
            </div>

            {/* Card de Habilidades */}
            <div className="bg-white p-4 rounded-xl shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="w-40 h-5 rounded bg-slate-200" />
                <div className="w-24 h-4 rounded bg-slate-200" />
              </div>
              <div className="flex flex-col gap-2">
                <div className="h-11 rounded-lg bg-[#f2f4f6] px-3 flex items-center justify-between">
                  <div className="w-32 h-4 rounded bg-slate-200" />
                  <div className="w-36 h-3 rounded bg-slate-200" />
                </div>
                <div className="h-11 rounded-lg bg-[#f2f4f6] px-3 flex items-center justify-between">
                  <div className="w-40 h-4 rounded bg-slate-200" />
                  <div className="w-14 h-5 rounded bg-slate-200" />
                </div>
              </div>
            </div>
          </div>

          {/* Coluna Direita (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Banner de Cabeçalho (Nome, Região e BST) */}
            <div className="bg-white rounded-xl p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-32 h-4 rounded bg-slate-200" />
                  <div className="w-24 h-5 rounded-full bg-slate-200" />
                </div>
                <div className="w-48 h-10 rounded-lg bg-slate-300" />
              </div>

              {/* Miniatura Circular BST */}
              <div className="flex items-center gap-3 bg-[#f2f4f6] px-4 py-2.5 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-slate-200" />
                <div className="space-y-1.5">
                  <div className="w-24 h-3 rounded bg-slate-200" />
                  <div className="w-28 h-4 rounded bg-slate-300" />
                </div>
              </div>
            </div>

            {/* Card de Atributos Básicos (Base Stats) */}
            <div className="bg-white rounded-xl p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="w-52 h-6 rounded bg-slate-200" />
                <div className="w-28 h-4 rounded bg-slate-200" />
              </div>

              {/* 6 Barras de Progresso */}
              <div className="space-y-4">
                {[...Array(6)].map((_, idx) => (
                  <div key={idx} className="grid grid-cols-12 items-center gap-2">
                    <div className="col-span-3 sm:col-span-2 h-4 rounded bg-slate-200" />
                    <div className="col-span-2 sm:col-span-1 h-4 rounded bg-slate-200" />
                    <div className="col-span-7 sm:col-span-9 bg-[#eceef0] h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-slate-300 h-full rounded-full"
                        style={{ width: `${30 + ((idx * 11) % 35)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Rodapé de Total */}
              <div className="mt-1 bg-[#f2f4f6] rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-14 h-6 rounded bg-slate-200" />
                  <div className="w-12 h-7 rounded bg-slate-300" />
                </div>
                <div className="w-64 h-4 rounded bg-slate-200" />
              </div>
            </div>

            {/* Card de Cadeia Evolutiva */}
            <div className="bg-white rounded-xl p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="w-40 h-6 rounded bg-slate-200" />
                <div className="w-32 h-4 rounded bg-slate-200" />
              </div>

              {/* 3 Estágios + 2 Setas */}
              <div className="grid grid-cols-1 md:grid-cols-5 items-center gap-2 pt-1">
                {[0, 1, 2].map((stage, idx) => (
                  <React.Fragment key={stage}>
                    <div className="flex flex-col items-center p-4 rounded-xl bg-[#f2f4f6] gap-2">
                      <div className="w-10 h-3.5 rounded bg-slate-200" />
                      <div className="w-20 h-20 rounded-full bg-slate-200 my-1" />
                      <div className="w-24 h-4 rounded bg-slate-300" />
                      <div className="w-14 h-4 rounded-full bg-slate-200" />
                    </div>
                    {idx < 2 && (
                      <div className="flex flex-col items-center justify-center py-2 md:py-0 gap-1">
                        <div className="w-6 h-6 rounded-full bg-slate-200" />
                        <div className="w-14 h-3 rounded bg-slate-200" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Card de Eficácia em Batalha */}
            <div className="bg-white rounded-xl p-6 shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="w-40 h-5 rounded bg-slate-200" />
                <div className="w-44 h-4 rounded bg-slate-200" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-2">
                  <div className="w-36 h-4 rounded bg-slate-200" />
                  <div className="flex gap-2">
                    <div className="w-20 h-7 rounded bg-slate-200" />
                    <div className="w-20 h-7 rounded bg-slate-200" />
                    <div className="w-20 h-7 rounded bg-slate-200" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="w-40 h-4 rounded bg-slate-200" />
                  <div className="flex gap-2">
                    <div className="w-24 h-7 rounded bg-slate-200" />
                    <div className="w-20 h-7 rounded bg-slate-200" />
                    <div className="w-20 h-7 rounded bg-slate-200" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

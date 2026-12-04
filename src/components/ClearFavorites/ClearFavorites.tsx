import { forwardRef, useImperativeHandle, useRef } from 'react';

interface ConfirmDialogProps {
  onConfirm: (value: boolean) => void;
}

export interface ConfirmDialogHandle {
  open: () => void;
}

export const ClearFavorites = forwardRef<ConfirmDialogHandle, ConfirmDialogProps>(
  ({ onConfirm }, ref) => {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useImperativeHandle(ref, () => ({
      open: () => {
        dialogRef.current?.showModal();
      },
    }));

    const confirmation = (confirmed: boolean) => {
      dialogRef.current?.close();
      onConfirm(confirmed);
    };

    return (
      <dialog
        ref={dialogRef}
        className="
          fixed inset-0 m-auto
          w-[90%] max-w-md
          rounded-2xl
          border border-gray-200
          bg-white
          p-0
          shadow-2xl
          backdrop:bg-black/60
          backdrop:backdrop-blur-sm
          open:animate-in
          open:fade-in
          open:zoom-in-95
          duration-200
        "
      >
        <div className="flex flex-col items-center p-8 text-center">
          {/* Ícone */}
          <div
            className="
            mb-5 flex h-16 w-16 items-center justify-center
            rounded-full bg-red-50
          "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-red-500"
            >
              <path d="M12 9v4" />
              <path d="M12 17h.01" />
              <path d="M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0Z" />
            </svg>
          </div>

          {/* Conteúdo */}
          <h2 className="text-xl font-bold tracking-tight text-gray-900">Limpar favoritos?</h2>

          <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-500">
            Tem certeza de que deseja remover todos os seus Pokémon favoritos? Essa ação não poderá
            ser desfeita.
          </p>

          {/* Botões */}
          <div className="mt-8 flex w-full flex-col-reverse gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => confirmation(false)}
              className="
                flex-1 rounded-xl border border-gray-200
                bg-white px-5 py-3
                text-sm font-semibold text-gray-700
                transition hover:bg-gray-50
                focus:outline-none focus:ring-2
                focus:ring-gray-300 focus:ring-offset-2
              "
            >
              Cancelar
            </button>

            <button
              type="button"
              onClick={() => confirmation(true)}
              className="
                flex-1 rounded-xl bg-red-500
                px-5 py-3
                text-sm font-semibold text-white
                shadow-sm
                transition hover:bg-red-600
                active:scale-[0.98]
                focus:outline-none focus:ring-2
                focus:ring-red-400 focus:ring-offset-2
              "
            >
              Sim, limpar tudo
            </button>
          </div>
        </div>
      </dialog>
    );
  },
);

ClearFavorites.displayName = 'ClearFavorites';

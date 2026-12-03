interface FavoritesToastProps {
  message: string | null;
}

export function FavoritesToast({ message }: FavoritesToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-4 inset-x-4 sm:inset-x-auto sm:bottom-6 sm:right-6 z-50 bg-inverse-surface text-inverse-on-surface px-space-md py-space-sm rounded-lg shadow-lg flex items-center gap-space-sm transition-all duration-300 ${
        message ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'
      }`}
    >
      <span className="material-symbols-outlined text-primary-fixed text-[20px] shrink-0">
        check_circle
      </span>
      <span className="font-body-md text-body-md">{message}</span>
    </div>
  );
}

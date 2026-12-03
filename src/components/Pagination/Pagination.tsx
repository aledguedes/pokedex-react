interface PaginationProps {
  currentPage: number;
  totalPages: number;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  disabled = false,
  ariaLabel = 'Paginação',
  className = 'mt-space-xl',
  onPageChange,
}: PaginationProps) {
  return (
    <nav
      aria-label={ariaLabel}
      className={`flex flex-wrap justify-center items-center gap-space-sm sm:gap-space-md ${className}`}
    >
      <button
        type="button"
        disabled={currentPage <= 1 || disabled}
        onClick={() => onPageChange(currentPage - 1)}
        className="order-1 sm:order-none flex-1 sm:flex-none max-w-36 sm:max-w-none inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-primary"
      >
        Anterior
      </button>

      <span className="order-first sm:order-none w-full sm:w-auto text-center font-body-md text-body-md text-on-surface-variant">
        Página {currentPage} de {totalPages}
      </span>

      <button
        type="button"
        disabled={currentPage >= totalPages || disabled}
        onClick={() => onPageChange(currentPage + 1)}
        className="order-2 sm:order-none flex-1 sm:flex-none max-w-36 sm:max-w-none inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-primary"
      >
        Próxima
      </button>
    </nav>
  );
}

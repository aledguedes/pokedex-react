import { useState } from 'react';
import { NavLink, useMatch } from 'react-router';

export function Header() {
  const currentPath = window.location.pathname;
  console.log(currentPath);
  const detailsMatch = useMatch('/pokemon/:id');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dataButton = [
    { id: 1, label: 'Home', path: '/', end: true },
    { id: 2, label: 'Detalhes', path: '/pokemon/:id', disabled: true },
    { id: 3, label: 'Favoritos', path: '/favorites' },
    { id: 4, label: 'Sobre', path: '/about' },
  ];

  const navItemClassName = (isActive: boolean) =>
    `transition-colors font-bold rounded-lg px-3 py-1.5 ${
      isActive
        ? 'bg-primary-container text-on-primary-container'
        : 'text-on-surface-variant hover:text-on-surface'
    }`;

  const renderNavItems = (onNavigate?: () => void) =>
    dataButton.map((button) =>
      button.disabled ? (
        <span
          key={button.id}
          aria-disabled="true"
          aria-current={detailsMatch ? 'page' : undefined}
          className={`${navItemClassName(Boolean(detailsMatch))} cursor-not-allowed opacity-50`}
        >
          {button.label}
        </span>
      ) : (
        <NavLink
          key={button.id}
          to={button.path}
          onClick={onNavigate}
          className={({ isActive }) => navItemClassName(isActive)}
        >
          {button.label}
        </NavLink>
      ),
    );

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-16 max-w-7xl mx-auto px-margin flex items-center justify-between gap-gutter">
        <div className="flex items-center gap-space-sm">
          <img
            alt="Pokédex Logo"
            className="h-8 w-auto object-contain"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDvCiBVy3Lo3QpMWgaJyqg8OatTuyXNBX378y41WRfUqULnt-5ehqUVXs9Gr9CzoT5r4SVMeKyMCCvfyB2Da6nGZwjCHmlqYTB83EDT0vvv4Jw9xM9yyxgjuKSRTqpb8mnzqWF4tSdX0UF_adkUhZdFobfdd-ZlOgxbuCNYD39LlTr0QnAwX3C7Dk28BIqtiKFKNhe_sN1stk18SRqq7Ulrl82SQxlHk75MStmItb1"
          />
          <span className="font-headline-sm text-headline-sm text-on-surface tracking-tight">
            Pokédex
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-space-lg">{renderNavItems()}</nav>

        <button
          type="button"
          className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg text-on-surface-variant hover:text-on-surface"
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="material-symbols-outlined">{isMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-nav"
          className="md:hidden absolute top-full left-0 w-full bg-surface/95 backdrop-blur-xl shadow-md flex flex-col gap-space-sm p-space-md"
        >
          {renderNavItems(() => setIsMenuOpen(false))}
        </nav>
      )}
    </header>
  );
}

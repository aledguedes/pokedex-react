import { NavLink } from 'react-router';

export function Header() {
  const dataButton = [
    { id: 1, label: 'Home', path: '/', end: true },
    { id: 2, label: 'Favoritos', path: '/favorites' },
    { id: 3, label: 'Sobre', path: '/about' },
  ];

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

        <nav className="hidden md:flex items-center gap-space-lg">
          {dataButton.map((button) => (
            <NavLink
              key={button.id}
              to={button.path}
              className={({ isActive }) =>
                `transition-colors font-bold rounded-lg px-3 py-1.5 ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`
              }
            >
              {button.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
          </div>
        </div>
      </div>
    </header>
  );
}

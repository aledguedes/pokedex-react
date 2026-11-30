import type { ButtonProps } from './Button.types';

export function Button({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  onClick,
}: ButtonProps) {
  const variants = {
    primary: 'bg-primary text-on-primary border-transparent',
    outline: 'bg-transparent text-primary border border-outline',
    secondary: 'bg-secondary text-on-secondary border-transparent',
  };

  const sizes = {
    small: 'px-2 py-1 text-label-sm',
    medium: 'px-4 py-2 text-label-lg',
    large: 'px-6 py-3 text-body-lg',
  };

  return (
    <button
      className={`cursor-pointer ${variants[variant]} ${sizes[size]} rounded-lg`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

import type { ReactNode } from 'react';

export interface ButtonProps {
  children: ReactNode;
  variant: 'primary' | 'outline' | 'secondary';
  size: 'small' | 'medium' | 'large';
  disabled: boolean;
  onClick?: () => void;
}

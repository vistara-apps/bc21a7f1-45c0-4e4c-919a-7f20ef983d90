'use client';

import { ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

interface CallToActionButtonProps {
  children: ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  loading?: boolean;
  price?: string;
  className?: string;
}

export function CallToActionButton({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  loading = false,
  price,
  className = '',
}: CallToActionButtonProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'secondary':
        return 'glass-button hover:bg-opacity-30';
      default:
        return 'primary-button';
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`${getVariantClasses()} w-full flex items-center justify-center space-x-2 py-4 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      
      <span className="flex items-center space-x-2">
        {children}
        {price && (
          <span className="ml-2 px-2 py-1 bg-white bg-opacity-20 rounded text-sm">
            ${price}
          </span>
        )}
      </span>
    </button>
  );
}

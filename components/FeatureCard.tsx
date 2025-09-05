'use client';

import { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  onClick: () => void;
  variant?: 'default' | 'primary' | 'accent';
  price?: string;
}

export function FeatureCard({ 
  title, 
  description, 
  icon, 
  onClick, 
  variant = 'default',
  price 
}: FeatureCardProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'feature-card border-orange-400 border-opacity-50 hover:border-opacity-70';
      case 'accent':
        return 'feature-card border-teal-400 border-opacity-50 hover:border-opacity-70';
      default:
        return 'feature-card';
    }
  };

  return (
    <div 
      className={`${getVariantClasses()} group animate-slide-up`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-white bg-opacity-20 rounded-lg group-hover:bg-opacity-30 transition-all duration-200">
            {icon}
          </div>
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
            <p className="text-white text-opacity-80 text-sm leading-relaxed">
              {description}
            </p>
            
            {price && (
              <div className="mt-3">
                <span className="inline-flex items-center px-3 py-1 bg-gradient-to-r from-orange-400 to-orange-500 text-white text-xs font-medium rounded-full">
                  ${price}
                </span>
              </div>
            )}
          </div>
        </div>
        
        <ChevronRight className="w-5 h-5 text-white text-opacity-60 group-hover:text-opacity-100 group-hover:translate-x-1 transition-all duration-200" />
      </div>
    </div>
  );
}

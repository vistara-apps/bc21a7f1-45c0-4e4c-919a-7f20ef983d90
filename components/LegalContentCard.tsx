'use client';

import { LegalContent } from '@/lib/legal-content';
import { formatDate } from '@/lib/utils';
import { Clock, Tag, MapPin } from 'lucide-react';

interface LegalContentCardProps {
  content: LegalContent;
  onClick?: () => void;
  variant?: 'default' | 'compact';
}

export function LegalContentCard({ 
  content, 
  onClick, 
  variant = 'default' 
}: LegalContentCardProps) {
  const priorityColors = {
    high: 'text-red-400 bg-red-400 bg-opacity-20',
    medium: 'text-yellow-400 bg-yellow-400 bg-opacity-20',
    low: 'text-green-400 bg-green-400 bg-opacity-20',
  };

  const categoryIcons = {
    traffic: '🚗',
    search: '🔍',
    arrest: '⚖️',
    general: '📜',
  };

  if (variant === 'compact') {
    return (
      <div 
        className="glass-card p-4 cursor-pointer hover:bg-opacity-15 transition-all duration-200"
        onClick={onClick}
      >
        <div className="flex items-start space-x-3">
          <div className="text-2xl">{categoryIcons[content.category]}</div>
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-medium text-sm truncate">
              {content.title}
            </h3>
            <p className="text-white text-opacity-70 text-xs mt-1 line-clamp-2">
              {content.content}
            </p>
            <div className="flex items-center space-x-2 mt-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[content.priority]}`}>
                {content.priority}
              </span>
              <span className="text-white text-opacity-50 text-xs">
                {content.state}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="glass-card p-6 cursor-pointer hover:bg-opacity-15 transition-all duration-200"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-3xl">{categoryIcons[content.category]}</div>
          <div>
            <h3 className="text-white font-semibold text-lg">
              {content.title}
            </h3>
            <div className="flex items-center space-x-2 mt-1">
              <MapPin className="w-4 h-4 text-white text-opacity-50" />
              <span className="text-white text-opacity-70 text-sm">
                {content.state}
              </span>
            </div>
          </div>
        </div>
        
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${priorityColors[content.priority]}`}>
          {content.priority}
        </span>
      </div>

      <p className="text-white text-opacity-80 leading-relaxed mb-4">
        {content.content}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Tag className="w-4 h-4 text-white text-opacity-50" />
          <div className="flex flex-wrap gap-1">
            {content.tags.slice(0, 3).map((tag, index) => (
              <span 
                key={index}
                className="text-xs text-white text-opacity-60 bg-white bg-opacity-10 px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
            {content.tags.length > 3 && (
              <span className="text-xs text-white text-opacity-60">
                +{content.tags.length - 3} more
              </span>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-1 text-white text-opacity-50 text-xs">
          <Clock className="w-3 h-3" />
          <span>Updated {formatDate(content.lastUpdated)}</span>
        </div>
      </div>
    </div>
  );
}

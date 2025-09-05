'use client';

import { RightsCard } from '@/lib/types';
import { formatDate } from '@/lib/utils';
import { MapPin, Clock, Share2, Download } from 'lucide-react';

interface RightsCardDisplayProps {
  card: RightsCard;
  variant?: 'compact' | 'detailed';
}

export function RightsCardDisplay({ card, variant = 'detailed' }: RightsCardDisplayProps) {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: card.content.title,
        text: `Know your rights in ${card.locationContext.state}`,
        url: window.location.href,
      });
    }
  };

  const handleDownload = () => {
    // In a real app, this would generate a PDF or image
    console.log('Downloading rights card...');
  };

  if (variant === 'compact') {
    return (
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-white">{card.content.title}</h3>
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-white text-opacity-70" />
            <span className="text-sm text-white text-opacity-70">
              {card.locationContext.state}
            </span>
          </div>
        </div>
        
        <div className="space-y-2">
          {card.content.sections.slice(0, 2).map((section, index) => (
            <div key={index} className="border-l-2 border-orange-400 pl-3">
              <h4 className="text-sm font-medium text-white">{section.title}</h4>
              <p className="text-xs text-white text-opacity-80 mt-1">
                {section.content.substring(0, 100)}...
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">{card.content.title}</h2>
          <div className="flex items-center space-x-4 text-sm text-white text-opacity-70">
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>{card.locationContext.state}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{formatDate(card.generatedAt)}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button 
            onClick={handleShare}
            className="glass-button p-2"
            title="Share"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button 
            onClick={handleDownload}
            className="glass-button p-2"
            title="Download"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Rights Sections */}
      <div className="space-y-4 mb-6">
        {card.content.sections.map((section, index) => (
          <div key={index} className="bg-white bg-opacity-5 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <div className={`w-2 h-2 rounded-full ${
                section.priority === 'high' ? 'bg-red-400' :
                section.priority === 'medium' ? 'bg-yellow-400' : 'bg-green-400'
              }`} />
              <h3 className="text-lg font-semibold text-white">{section.title}</h3>
            </div>
            <p className="text-white text-opacity-90 leading-relaxed">
              {section.content}
            </p>
          </div>
        ))}
      </div>

      {/* Communication Scripts */}
      <div className="border-t border-white border-opacity-20 pt-6">
        <h3 className="text-lg font-semibold text-white mb-4">Communication Scripts</h3>
        <div className="space-y-3">
          {card.content.scripts.map((script, index) => (
            <div key={index} className="bg-white bg-opacity-5 rounded-lg p-4">
              <h4 className="text-sm font-medium text-orange-300 mb-2">{script.situation}</h4>
              <div className="space-y-2">
                <div>
                  <span className="text-xs text-white text-opacity-60">English:</span>
                  <p className="text-white text-opacity-90 text-sm">{script.english}</p>
                </div>
                <div>
                  <span className="text-xs text-white text-opacity-60">Español:</span>
                  <p className="text-white text-opacity-90 text-sm">{script.spanish}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

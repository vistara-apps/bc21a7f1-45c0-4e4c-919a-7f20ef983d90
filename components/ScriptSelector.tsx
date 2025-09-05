'use client';

import { useState } from 'react';
import { CommunicationScript } from '@/lib/types';
import { Copy, Volume2, Globe } from 'lucide-react';

interface ScriptSelectorProps {
  scripts: CommunicationScript[];
  selectedLanguage: 'en' | 'es';
  onLanguageChange: (lang: 'en' | 'es') => void;
  variant?: 'singleLang' | 'multiLang';
}

export function ScriptSelector({ 
  scripts, 
  selectedLanguage, 
  onLanguageChange, 
  variant = 'multiLang' 
}: ScriptSelectorProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (error) {
      console.error('Failed to copy text:', error);
    }
  };

  const handleSpeak = (text: string, lang: 'en' | 'es') => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'en' ? 'en-US' : 'es-ES';
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="glass-card p-6 animate-slide-up">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-teal-400 to-teal-500 rounded-lg">
            <Globe className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Communication Scripts</h2>
            <p className="text-sm text-white text-opacity-70">Ready-to-use phrases</p>
          </div>
        </div>

        {variant === 'multiLang' && (
          <div className="flex bg-white bg-opacity-10 rounded-lg p-1">
            <button
              onClick={() => onLanguageChange('en')}
              className={`px-3 py-1 rounded text-sm font-medium transition-all duration-200 ${
                selectedLanguage === 'en'
                  ? 'bg-white bg-opacity-20 text-white'
                  : 'text-white text-opacity-70 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => onLanguageChange('es')}
              className={`px-3 py-1 rounded text-sm font-medium transition-all duration-200 ${
                selectedLanguage === 'es'
                  ? 'bg-white bg-opacity-20 text-white'
                  : 'text-white text-opacity-70 hover:text-white'
              }`}
            >
              ES
            </button>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {scripts.map((script, index) => {
          const text = selectedLanguage === 'en' ? script.english : script.spanish;
          
          return (
            <div key={index} className="bg-white bg-opacity-5 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-white">{script.situation}</h3>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleSpeak(text, selectedLanguage)}
                    className="glass-button p-2"
                    title="Listen"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleCopy(text, index)}
                    className="glass-button p-2"
                    title="Copy"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="bg-white bg-opacity-10 rounded-lg p-4 mb-3">
                <p className="text-white text-opacity-90 leading-relaxed">
                  "{text}"
                </p>
              </div>

              {variant === 'multiLang' && (
                <div className="text-xs text-white text-opacity-60">
                  <span className="font-medium">
                    {selectedLanguage === 'en' ? 'English' : 'Español'}
                  </span>
                  {script.notes && (
                    <span className="ml-2">• {script.notes}</span>
                  )}
                </div>
              )}

              {copiedIndex === index && (
                <div className="mt-2 text-xs text-green-300">
                  ✓ Copied to clipboard
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-yellow-500 bg-opacity-20 border border-yellow-400 border-opacity-50 rounded-lg">
        <p className="text-yellow-200 text-sm">
          <strong>Tip:</strong> Practice these phrases beforehand so you can use them confidently when needed.
        </p>
      </div>
    </div>
  );
}

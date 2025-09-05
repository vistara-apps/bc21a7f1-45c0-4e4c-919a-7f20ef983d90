'use client';

import { ReactNode } from 'react';
import { Shield, Menu, User } from 'lucide-react';

interface AppShellProps {
  children: ReactNode;
  variant?: 'default' | 'glass';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  const shellClasses = variant === 'glass' 
    ? 'glass-card min-h-screen' 
    : 'min-h-screen bg-gradient-to-br from-purple-500 via-blue-600 to-pink-500';

  return (
    <div className={shellClasses}>
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-white border-opacity-20">
        <div className="max-w-xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-orange-400 to-orange-500 rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">KnowYourRights</h1>
                <p className="text-xs text-white text-opacity-70">Rights Now</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button className="glass-button p-2">
                <Menu className="w-5 h-5" />
              </button>
              <button className="glass-button p-2">
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-xl mx-auto px-6 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="mt-auto py-6">
        <div className="max-w-xl mx-auto px-6">
          <div className="glass-card p-4 text-center">
            <p className="text-sm text-white text-opacity-70">
              This app provides general legal information and is not a substitute for professional legal advice.
            </p>
            <p className="text-xs text-white text-opacity-50 mt-2">
              In case of emergency, call 911 immediately.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

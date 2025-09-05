'use client';

import { Shield, RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-blue-600 to-pink-500 flex items-center justify-center p-6">
      <div className="bg-white bg-opacity-10 backdrop-blur-lg border border-white border-opacity-20 rounded-lg p-8 text-center max-w-md w-full">
        <div className="w-16 h-16 mx-auto bg-red-500 bg-opacity-20 rounded-2xl flex items-center justify-center mb-6">
          <Shield className="w-8 h-8 text-red-400" />
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-4">
          Something went wrong!
        </h2>
        
        <p className="text-white text-opacity-80 mb-6 leading-relaxed">
          We encountered an error while loading the app. This might be a temporary issue.
        </p>
        
        <button
          onClick={reset}
          className="bg-gradient-to-r from-orange-400 to-orange-500 text-white px-6 py-3 rounded-lg font-medium hover:from-orange-500 hover:to-orange-600 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2 mx-auto"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
        
        <p className="text-white text-opacity-60 text-sm mt-4">
          If the problem persists, please contact support.
        </p>
      </div>
    </div>
  );
}

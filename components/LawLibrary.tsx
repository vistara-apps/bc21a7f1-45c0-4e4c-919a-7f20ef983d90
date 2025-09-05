'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, BookOpen, ArrowLeft } from 'lucide-react';
import { 
  searchLegalContent, 
  LEGAL_CATEGORIES, 
  getFeaturedContent,
  LegalContent,
  LegalCategory 
} from '@/lib/legal-content';
import { LegalContentCard } from './LegalContentCard';

interface LawLibraryProps {
  userState?: string;
  onBack?: () => void;
}

export function LawLibrary({ userState, onBack }: LawLibraryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchResults, setSearchResults] = useState<LegalContent[]>([]);
  const [featuredContent, setFeaturedContent] = useState<LegalContent[]>([]);
  const [selectedContent, setSelectedContent] = useState<LegalContent | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Load featured content on mount
    const featured = getFeaturedContent(userState);
    setFeaturedContent(featured);
    setSearchResults(featured);
  }, [userState]);

  useEffect(() => {
    // Debounced search
    const timeoutId = setTimeout(() => {
      if (searchQuery.trim() || selectedCategory) {
        setIsLoading(true);
        const results = searchLegalContent(searchQuery, userState, selectedCategory);
        setSearchResults(results);
        setIsLoading(false);
      } else {
        setSearchResults(featuredContent);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, selectedCategory, userState, featuredContent]);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId === selectedCategory ? '' : categoryId);
  };

  const handleContentSelect = (content: LegalContent) => {
    setSelectedContent(content);
  };

  const handleBackToList = () => {
    setSelectedContent(null);
  };

  if (selectedContent) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleBackToList}
            className="glass-button p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-xl font-bold text-white">Legal Information</h2>
        </div>
        
        <LegalContentCard 
          content={selectedContent} 
          variant="default"
        />
        
        <div className="glass-card p-6">
          <h3 className="text-white font-semibold mb-4">Related Information</h3>
          <div className="space-y-3">
            {searchLegalContent('', userState, selectedContent.category)
              .filter(item => item.id !== selectedContent.id)
              .slice(0, 3)
              .map(content => (
                <LegalContentCard
                  key={content.id}
                  content={content}
                  variant="compact"
                  onClick={() => handleContentSelect(content)}
                />
              ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        {onBack && (
          <button
            onClick={onBack}
            className="glass-button p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
        <div className="flex items-center space-x-3">
          <BookOpen className="w-6 h-6 text-white" />
          <h2 className="text-xl font-bold text-white">State Law Library</h2>
        </div>
        <div></div>
      </div>

      {/* Location Info */}
      {userState && (
        <div className="glass-card p-4">
          <p className="text-white text-opacity-80 text-sm">
            Showing legal information for <span className="font-semibold text-white">{userState}</span>
          </p>
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white text-opacity-50" />
        <input
          type="text"
          placeholder="Search legal topics, rights, or procedures..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="input-field w-full pl-12 pr-4"
        />
      </div>

      {/* Category Filters */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-white text-opacity-70" />
          <span className="text-white text-opacity-70 text-sm">Filter by category:</span>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {LEGAL_CATEGORIES.map((category: LegalCategory) => (
            <button
              key={category.id}
              onClick={() => handleCategorySelect(category.id)}
              className={`glass-card p-4 text-left transition-all duration-200 ${
                selectedCategory === category.id 
                  ? 'bg-white bg-opacity-20 border-white border-opacity-40' 
                  : 'hover:bg-opacity-15'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{category.icon}</span>
                <div>
                  <h3 className="text-white font-medium text-sm">{category.name}</h3>
                  <p className="text-white text-opacity-70 text-xs mt-1">
                    {category.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Search Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-white font-semibold">
            {searchQuery || selectedCategory ? 'Search Results' : 'Featured Content'}
          </h3>
          <span className="text-white text-opacity-70 text-sm">
            {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'}
          </span>
        </div>

        {isLoading ? (
          <div className="glass-card p-8 text-center">
            <div className="animate-spin w-8 h-8 border-2 border-white border-opacity-30 border-t-white rounded-full mx-auto mb-4"></div>
            <p className="text-white text-opacity-70">Searching legal content...</p>
          </div>
        ) : searchResults.length > 0 ? (
          <div className="space-y-4">
            {searchResults.map((content) => (
              <LegalContentCard
                key={content.id}
                content={content}
                onClick={() => handleContentSelect(content)}
                variant="default"
              />
            ))}
          </div>
        ) : (
          <div className="glass-card p-8 text-center">
            <BookOpen className="w-12 h-12 text-white text-opacity-50 mx-auto mb-4" />
            <h3 className="text-white font-medium mb-2">No Results Found</h3>
            <p className="text-white text-opacity-70 text-sm">
              Try adjusting your search terms or browse by category.
            </p>
          </div>
        )}
      </div>

      {/* Quick Access */}
      {!searchQuery && !selectedCategory && (
        <div className="glass-card p-6">
          <h3 className="text-white font-semibold mb-4">Quick Access</h3>
          <div className="grid grid-cols-1 gap-3">
            <button 
              onClick={() => setSearchQuery('traffic stop')}
              className="glass-button text-left p-3"
            >
              <span className="text-white">🚗 Traffic Stop Rights</span>
            </button>
            <button 
              onClick={() => setSearchQuery('search warrant')}
              className="glass-button text-left p-3"
            >
              <span className="text-white">🔍 Search and Seizure</span>
            </button>
            <button 
              onClick={() => setSearchQuery('miranda rights')}
              className="glass-button text-left p-3"
            >
              <span className="text-white">⚖️ Miranda Rights</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

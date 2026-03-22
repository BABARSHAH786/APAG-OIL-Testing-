'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { testingMethods, categories } from '@/lib/data';
import SearchBar from '@/components/SearchBar';
import CategoryFilter from '@/components/CategoryFilter';
import MethodCard from '@/components/MethodCard';
import { useBookmarks } from '@/contexts/BookmarkContext';
import { Filter } from 'lucide-react';

export default function MethodsPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const { toggleBookmark, isBookmarked } = useBookmarks();

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: testingMethods.length };
    categories.slice(1).forEach((cat) => {
      counts[cat.id] = testingMethods.filter((m) => m.category === cat.id).length;
    });
    return counts;
  }, []);

  const filteredMethods = useMemo(() => {
    return testingMethods.filter((method) => {
      const matchesCategory = selectedCategory === 'all' || method.category === selectedCategory;
      const matchesSearch = searchQuery === '' || 
        method.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        method.description.simple.toLowerCase().includes(searchQuery.toLowerCase()) ||
        method.description.technical.toLowerCase().includes(searchQuery.toLowerCase()) ||
        method.purpose.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Oil Testing Methods
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Comprehensive collection of {testingMethods.length} testing procedures for oil quality analysis
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search methods by name, description, or keywords..."
          />
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-gray-500 flex-shrink-0" />
            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              counts={categoryCounts}
            />
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-gray-600 dark:text-gray-400">
            Showing <span className="font-semibold text-gray-900 dark:text-white">{filteredMethods.length}</span> of{' '}
            <span className="font-semibold text-gray-900 dark:text-white">{testingMethods.length}</span> methods
          </p>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              Clear search
            </button>
          )}
        </div>

        {/* Methods Grid */}
        {filteredMethods.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMethods.map((method) => (
              <MethodCard
                key={method.id}
                method={method}
                isBookmarked={isBookmarked(method.id)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-200 dark:bg-gray-800 rounded-full mb-4">
              <Filter className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No methods found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Try adjusting your search or filter criteria
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

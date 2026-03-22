'use client';

import { useState, useMemo } from 'react';
import { formulas } from '@/lib/data';
import SearchBar from '@/components/SearchBar';
import FormulaCard from '@/components/FormulaCard';
import { useBookmarks } from '@/contexts/BookmarkContext';
import { Calculator, Filter } from 'lucide-react';

export default function FormulasPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { toggleBookmark, isBookmarked } = useBookmarks();

  const categories = useMemo(() => {
    const cats = new Set(formulas.map((f) => f.category));
    return ['all', ...Array.from(cats)];
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: formulas.length };
    categories.slice(1).forEach((cat) => {
      counts[cat] = formulas.filter((f) => f.category === cat).length;
    });
    return counts;
  }, [categories]);

  const filteredFormulas = useMemo(() => {
    return formulas.filter((formula) => {
      const matchesCategory = selectedCategory === 'all' || formula.category === selectedCategory;
      const matchesSearch = searchQuery === '' || 
        formula.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        formula.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        formula.expression.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-amber-100 dark:bg-amber-900/30 rounded-xl">
              <Calculator className="w-8 h-8 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                Oil Testing Formulas
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Essential calculations and equations for laboratory analysis
              </p>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search formulas by name, category, or expression..."
          />
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-gray-500 flex-shrink-0" />
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    selectedCategory === category
                      ? 'ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-gray-900 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {category === 'all' ? 'All' : category}
                  <span className="ml-2 px-2 py-0.5 bg-white/50 dark:bg-black/20 rounded-full text-xs">
                    {categoryCounts[category] || 0}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-gray-600 dark:text-gray-400">
            Showing <span className="font-semibold text-gray-900 dark:text-white">{filteredFormulas.length}</span> of{' '}
            <span className="font-semibold text-gray-900 dark:text-white">{formulas.length}</span> formulas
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

        {/* Formulas Grid */}
        {filteredFormulas.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredFormulas.map((formula) => (
              <FormulaCard
                key={formula.id}
                formula={formula}
                isBookmarked={isBookmarked(formula.id)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-200 dark:bg-gray-800 rounded-full mb-4">
              <Calculator className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No formulas found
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

        {/* Quick Reference */}
        <div className="mt-12 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <Calculator className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            Quick Reference
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Peroxide Value</h3>
              <code className="text-xs text-gray-700 dark:text-gray-300 font-mono block">
                PV = (V × 0.005 × 1000) / W
              </code>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Iodine Value</h3>
              <code className="text-xs text-gray-700 dark:text-gray-300 font-mono block">
                IV = ((Blank - Sample) × 12.69 × N) / W
              </code>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Acidity</h3>
              <code className="text-xs text-gray-700 dark:text-gray-300 font-mono block">
                Acidity = (V × 49 × 100 × 100) / (10 × W × 1000)
              </code>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Hardness</h3>
              <code className="text-xs text-gray-700 dark:text-gray-300 font-mono block">
                Hardness = Reading × 20
              </code>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Phosphatide</h3>
              <code className="text-xs text-gray-700 dark:text-gray-300 font-mono block">
                Phosphatide = (B.R × 0.01 × 0.0313 × 1000000) / W
              </code>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">PPM to %</h3>
              <code className="text-xs text-gray-700 dark:text-gray-300 font-mono block">
                % = (Answer × 30) / 10000
              </code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

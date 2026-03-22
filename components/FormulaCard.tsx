'use client';

import { Bookmark, BookmarkCheck, Calculator } from 'lucide-react';
import { Formula } from '@/lib/data';

interface FormulaCardProps {
  formula: Formula;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
}

export default function FormulaCard({ formula, isBookmarked, onToggleBookmark }: FormulaCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
            <Calculator className="w-6 h-6" />
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              onToggleBookmark(formula.id);
            }}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
          >
            {isBookmarked ? (
              <BookmarkCheck className="w-5 h-5 text-blue-500" />
            ) : (
              <Bookmark className="w-5 h-5 text-gray-400" />
            )}
          </button>
        </div>

        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          {formula.name}
        </h3>

        <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 mb-4">
          {formula.category}
        </span>

        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-4 mb-4">
          <code className="text-sm text-gray-800 dark:text-gray-200 font-mono break-words">
            {formula.expression}
          </code>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            Variables:
          </p>
          {formula.variables.map((variable, index) => (
            <div key={index} className="flex items-start gap-2">
              <span className="text-blue-600 dark:text-blue-400 font-mono text-sm font-bold min-w-[20px]">
                {variable.name}
              </span>
              <span className="text-gray-600 dark:text-gray-300 text-sm">
                {variable.description}
              </span>
            </div>
          ))}
        </div>

        {formula.example && (
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              <span className="font-semibold">Example:</span> {formula.example.description}
            </p>
            <div className="mt-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
              <p className="text-xs text-gray-700 dark:text-gray-300 font-mono">
                {formula.example.calculation}
              </p>
              <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold mt-1">
                {formula.example.result}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

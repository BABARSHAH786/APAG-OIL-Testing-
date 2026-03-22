'use client';

import Link from 'next/link';
import { Bookmark, BookmarkCheck, Beaker, FlaskConical, Gauge, Shield } from 'lucide-react';
import { TestingMethod } from '@/lib/data';

interface MethodCardProps {
  method: TestingMethod;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
}

const categoryIcons = {
  chemical: Beaker,
  physical: Gauge,
  quality: FlaskConical,
  safety: Shield,
};

const categoryColors = {
  chemical: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
  physical: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
  quality: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
  safety: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
};

export default function MethodCard({ method, isBookmarked, onToggleBookmark }: MethodCardProps) {
  const Icon = categoryIcons[method.category];
  const colorClass = categoryColors[method.category];

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-xl ${colorClass}`}>
            <Icon className="w-6 h-6" />
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              onToggleBookmark(method.id);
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

        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {method.title}
        </h3>

        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
          {method.description.simple}
        </p>

        <div className="flex items-center justify-between">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${colorClass}`}>
            {method.category.charAt(0).toUpperCase() + method.category.slice(1)}
          </span>
          <Link
            href={`/methods/${method.slug}`}
            className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline flex items-center"
          >
            Read More →
          </Link>
        </div>
      </div>
    </div>
  );
}

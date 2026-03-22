'use client';

import { Beaker, Gauge, FlaskConical, Shield, Layers } from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  counts: Record<string, number>;
}

const categoryIcons: Record<string, React.ElementType> = {
  all: Layers,
  chemical: Beaker,
  physical: Gauge,
  quality: FlaskConical,
  safety: Shield,
};

const categoryColors: Record<string, string> = {
  all: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700',
  chemical: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50',
  physical: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50',
  quality: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 hover:bg-purple-200 dark:hover:bg-purple-900/50',
  safety: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50',
};

export default function CategoryFilter({ 
  selectedCategory, 
  onSelectCategory,
  counts 
}: CategoryFilterProps) {
  const categories = [
    { id: 'all', name: 'All Tests' },
    { id: 'chemical', name: 'Chemical' },
    { id: 'physical', name: 'Physical' },
    { id: 'quality', name: 'Quality' },
    { id: 'safety', name: 'Safety' },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const Icon = categoryIcons[category.id];
        const isSelected = selectedCategory === category.id;
        const colorClass = categoryColors[category.id];

        return (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              isSelected
                ? 'ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-gray-900 ' + colorClass
                : colorClass
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{category.name}</span>
            <span className="px-2 py-0.5 bg-white/50 dark:bg-black/20 rounded-full text-xs">
              {counts[category.id] || 0}
            </span>
          </button>
        );
      })}
    </div>
  );
}

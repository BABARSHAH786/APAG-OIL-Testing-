'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Bookmark, BookmarkCheck, Beaker, FlaskConical, Gauge, Shield, Clock, Target, Award, AlertCircle } from 'lucide-react';
import { testingMethods } from '@/lib/data';
import { useBookmarks } from '@/contexts/BookmarkContext';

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

export default function MethodDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toggleBookmark, isBookmarked } = useBookmarks();
  
  const method = testingMethods.find((m) => m.slug === params.slug);

  if (!method) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Method Not Found</h1>
          <Link href="/methods" className="text-blue-600 dark:text-blue-400 hover:underline">
            ← Back to Methods
          </Link>
        </div>
      </div>
    );
  }

  const Icon = categoryIcons[method.category];
  const colorClass = categoryColors[method.category];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>

        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-xl ${colorClass}`}>
                <Icon className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {method.title}
                </h1>
                <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium ${colorClass}`}>
                  {method.category.charAt(0).toUpperCase() + method.category.slice(1)} Test
                </span>
              </div>
            </div>
            <button
              onClick={() => toggleBookmark(method.id)}
              className="p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label={isBookmarked(method.id) ? 'Remove bookmark' : 'Add bookmark'}
            >
              {isBookmarked(method.id) ? (
                <BookmarkCheck className="w-6 h-6 text-blue-500" />
              ) : (
                <Bookmark className="w-6 h-6 text-gray-400" />
              )}
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
                Simple Explanation
              </h3>
              <p className="text-gray-700 dark:text-gray-300">{method.description.simple}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
                Technical Description
              </h3>
              <p className="text-gray-700 dark:text-gray-300">{method.description.technical}</p>
            </div>
          </div>

          {method.purpose && (
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <div className="flex items-start gap-3">
                <Target className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Purpose</h3>
                  <p className="text-gray-700 dark:text-gray-300">{method.purpose}</p>
                </div>
              </div>
            </div>
          )}

          {method.range && (
            <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <div className="flex items-start gap-3">
                <Gauge className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Standard Range</h3>
                  <p className="text-gray-700 dark:text-gray-300 font-mono text-sm">{method.range}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Procedure */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Procedure</h2>
          </div>
          <ol className="space-y-4">
            {method.procedure.map((step, index) => (
              <li key={index} className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </span>
                <p className="text-gray-700 dark:text-gray-300 pt-1.5">{step}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Formula */}
        {method.formula && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                <Award className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Formula</h2>
            </div>
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl p-6 mb-6">
              <code className="text-lg text-gray-800 dark:text-gray-200 font-mono block text-center">
                {method.formula.expression}
              </code>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Variables:</h3>
              <div className="space-y-2">
                {method.formula.variables.map((variable, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                    <span className="font-mono font-bold text-blue-600 dark:text-blue-400 min-w-[80px]">
                      {variable.name}
                    </span>
                    <span className="text-gray-700 dark:text-gray-300">{variable.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Applications */}
        {method.applications && method.applications.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <Target className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Applications</h2>
            </div>
            <ul className="grid md:grid-cols-2 gap-3">
              {method.applications.map((app, index) => (
                <li key={index} className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0 mt-2" />
                  <span className="text-gray-700 dark:text-gray-300">{app}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Advantages & Disadvantages */}
        {(method.advantages || method.disadvantages) && (
          <div className="grid md:grid-cols-2 gap-6">
            {method.advantages && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Advantages</h2>
                <ul className="space-y-2">
                  {method.advantages.map((adv, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700 dark:text-gray-300">{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {method.disadvantages && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Disadvantages</h2>
                <ul className="space-y-2">
                  {method.disadvantages.map((dis, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300">{dis}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Navigation */}
        <div className="mt-8 flex justify-between">
          <Link
            href="/methods"
            className="px-6 py-3 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
          >
            ← All Methods
          </Link>
          <Link
            href="/formulas"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            View Formulas →
          </Link>
        </div>
      </div>
    </div>
  );
}

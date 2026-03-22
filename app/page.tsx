'use client';

import Link from 'next/link';
import { Beaker, Calculator, BookOpen, ArrowRight, FlaskConical, Gauge, Shield } from 'lucide-react';
import { testingMethods, formulas, categories, quickRanges } from '@/lib/data';
import MethodCard from '@/components/MethodCard';
import { useBookmarks } from '@/contexts/BookmarkContext';

export default function Home() {
  const { toggleBookmark, isBookmarked } = useBookmarks();
  
  const featuredMethods = testingMethods.slice(0, 6);
  const topFormulas = formulas.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl">
                <Beaker className="w-16 h-16" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Oil Testing Methods Guide
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Your comprehensive resource for laboratory testing procedures, formulas, and quality control methods for oils and fats.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/methods"
                className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                Explore Methods
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/formulas"
                className="px-8 py-4 bg-blue-500/30 backdrop-blur-sm text-white rounded-xl font-semibold hover:bg-blue-500/50 transition-colors flex items-center gap-2"
              >
                <Calculator className="w-5 h-5" />
                View Formulas
              </Link>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-xl">
              <div className="text-3xl font-bold">{testingMethods.length}</div>
              <div className="text-blue-200 text-sm">Testing Methods</div>
            </div>
            <div className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-xl">
              <div className="text-3xl font-bold">{formulas.length}</div>
              <div className="text-blue-200 text-sm">Formulas</div>
            </div>
            <div className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-xl">
              <div className="text-3xl font-bold">{categories.length - 1}</div>
              <div className="text-blue-200 text-sm">Categories</div>
            </div>
            <div className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-xl">
              <div className="text-3xl font-bold">100%</div>
              <div className="text-blue-200 text-sm">Free Access</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Browse by Category
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/methods?category=chemical" className="group p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-900/10 rounded-2xl hover:shadow-lg transition-all">
              <div className="p-3 bg-blue-500 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                <FlaskConical className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Chemical Tests</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Tests involving chemical reactions and titrations</p>
            </Link>
            
            <Link href="/methods?category=physical" className="group p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-900/10 rounded-2xl hover:shadow-lg transition-all">
              <div className="p-3 bg-green-500 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                <Gauge className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Physical Tests</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Tests measuring physical properties</p>
            </Link>
            
            <Link href="/methods?category=quality" className="group p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-900/10 rounded-2xl hover:shadow-lg transition-all">
              <div className="p-3 bg-purple-500 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                <Beaker className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Quality Tests</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Quality assessment and verification tests</p>
            </Link>
            
            <Link href="/methods?category=safety" className="group p-6 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-900/10 rounded-2xl hover:shadow-lg transition-all">
              <div className="p-3 bg-red-500 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Safety Tests</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Water quality and safety monitoring</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Methods */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Featured Methods
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Most commonly used oil testing procedures
              </p>
            </div>
            <Link
              href="/methods"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline flex items-center gap-2"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredMethods.map((method) => (
              <MethodCard
                key={method.id}
                method={method}
                isBookmarked={isBookmarked(method.id)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quick Reference Ranges */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Quick Reference Ranges
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-900/10 rounded-2xl">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Beaker className="w-5 h-5 text-amber-600" />
                Peroxide Value Ranges
              </h3>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex justify-between"><span>Crude Oil:</span> <span className="font-semibold">{quickRanges.peroxideValue.CrudeOil}</span></li>
                <li className="flex justify-between"><span>Bleach Oil:</span> <span className="font-semibold">{quickRanges.peroxideValue.BleachOil}</span></li>
                <li className="flex justify-between"><span>Deodorizer:</span> <span className="font-semibold">{quickRanges.peroxideValue.Deodorizer}</span></li>
                <li className="flex justify-between"><span>Cooking Oil:</span> <span className="font-semibold">{quickRanges.peroxideValue.CookingOil}</span></li>
                <li className="flex justify-between"><span>Rancid:</span> <span className="font-semibold text-red-600">{quickRanges.peroxideValue.Rancid}</span></li>
              </ul>
            </div>
            
            <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-900/10 rounded-2xl">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Gauge className="w-5 h-5 text-blue-600" />
                Iodine Value Ranges
              </h3>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex justify-between"><span>Ghee:</span> <span className="font-semibold">{quickRanges.iodineValue.Ghee}</span></li>
                <li className="flex justify-between"><span>Oil:</span> <span className="font-semibold">{quickRanges.iodineValue.Oil}</span></li>
              </ul>
              <div className="mt-4 pt-4 border-t border-blue-200 dark:border-blue-800">
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Refractive Index: {quickRanges.refractiveIndex.Range}
                </p>
              </div>
            </div>
            
            <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-900/10 rounded-2xl">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FlaskConical className="w-5 h-5 text-green-600" />
                Moisture Ranges
              </h3>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex justify-between"><span>SBO:</span> <span className="font-semibold">{quickRanges.moisture.SBO}</span></li>
                <li className="flex justify-between"><span>RSO:</span> <span className="font-semibold">{quickRanges.moisture.RSO}</span></li>
                <li className="flex justify-between"><span>Dry Out:</span> <span className="font-semibold">{quickRanges.moisture.DryOut}</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Top Formulas */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Essential Formulas
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Key calculations for oil testing
              </p>
            </div>
            <Link
              href="/formulas"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline flex items-center gap-2"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topFormulas.map((formula) => (
              <div key={formula.id} className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{formula.name}</h3>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4">
                  {formula.category}
                </span>
                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-4 mb-4">
                  <code className="text-sm text-gray-800 dark:text-gray-200 font-mono">
                    {formula.expression}
                  </code>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {formula.variables.map((v, i) => (
                    <span key={i} className="block">
                      <span className="font-semibold text-blue-600 dark:text-blue-400">{v.name}:</span> {v.description}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BookOpen className="w-16 h-16 mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl font-bold mb-4">Ready to Start Testing?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Explore our complete collection of oil testing methods and formulas with detailed procedures.
          </p>
          <Link
            href="/methods"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
          >
            Browse All Methods
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

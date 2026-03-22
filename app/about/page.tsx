'use client';

import { BookOpen, Beaker, Target, Users, Lightbulb, Award } from 'lucide-react';
import { vivaQuestions, nutritionalInfo } from '@/lib/data';
import { useState } from 'react';

export default function AboutPage() {
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-blue-100 dark:bg-blue-900/30 rounded-2xl mb-6">
            <BookOpen className="w-12 h-12 text-blue-600 dark:text-blue-400" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Oil Testing Guide
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Your comprehensive resource for oil testing methods, formulas, and quality control procedures
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl w-fit mb-4">
              <Beaker className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Comprehensive Methods
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Complete collection of oil testing procedures with step-by-step instructions
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md">
            <div className="p-3 bg-amber-100 dark:bg-amber-900/30 rounded-xl w-fit mb-4">
              <Target className="w-8 h-8 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Accurate Formulas
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Essential calculations with variable explanations and examples
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md">
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl w-fit mb-4">
              <Users className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              For Everyone
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Designed for students, lab technicians, and quality control professionals
            </p>
          </div>
        </div>

        {/* Purpose Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-md mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Our Purpose</h2>
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              This comprehensive guide has been created to serve as a complete resource for professionals 
              and students working in oil testing laboratories. It contains detailed procedures for all 
              major oil testing methods, essential formulas, and quick reference ranges.
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              Whether you're performing quality control tests on crude oil, monitoring the refining 
              process, or conducting research on oil properties, this guide provides the information 
              you need in a clear, accessible format.
            </p>
          </div>
        </div>

        {/* Viva Questions Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-md mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
              <Lightbulb className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Viva / Theory Questions
            </h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Common questions and answers for laboratory examinations and interviews
          </p>
          <div className="space-y-3">
            {vivaQuestions.map((item, index) => (
              <div
                key={index}
                className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setExpandedQuestion(expandedQuestion === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <span className="font-medium text-gray-900 dark:text-white pr-4">
                    {item.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      expandedQuestion === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {expandedQuestion === index && (
                  <div className="p-4 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-gray-700 dark:text-gray-300">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Nutritional Information Section */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
              <Award className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Nutritional Information
            </h2>
          </div>
          <div className="space-y-6">
            {nutritionalInfo.map((info, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  {info.topic}
                </h3>
                <ul className="space-y-2">
                  {info.points.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0 mt-2" />
                      <span className="text-gray-700 dark:text-gray-300">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Ideal Oil Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-md mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            What is Ideal Oil?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <div className="text-3xl mb-2">💰</div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">Cost</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Economically viable and affordable
              </p>
            </div>
            <div className="text-center p-6 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <div className="text-3xl mb-2">🥗</div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">Nutrient</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Rich in essential nutrients
              </p>
            </div>
            <div className="text-center p-6 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
              <div className="text-3xl mb-2">⚙️</div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">Functionality</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Suitable for intended use
              </p>
            </div>
          </div>
        </div>

        {/* Oil Frying Stages */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-md">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Stages of Oil During Frying
          </h2>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-500 via-yellow-500 to-red-500" />
            <div className="space-y-6">
              <div className="relative pl-12">
                <div className="absolute left-2 w-4 h-4 bg-green-500 rounded-full border-4 border-white dark:border-gray-800" />
                <h3 className="font-bold text-gray-900 dark:text-white">Breaking Oil</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  First fry not good - color, crispiness, taste not optimal
                </p>
              </div>
              <div className="relative pl-12">
                <div className="absolute left-2 w-4 h-4 bg-green-400 rounded-full border-4 border-white dark:border-gray-800" />
                <h3 className="font-bold text-gray-900 dark:text-white">Fresh Oil</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  New oil ready for cooking
                </p>
              </div>
              <div className="relative pl-12">
                <div className="absolute left-2 w-4 h-4 bg-yellow-500 rounded-full border-4 border-white dark:border-gray-800" />
                <h3 className="font-bold text-gray-900 dark:text-white">Optimum Oil</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Best point for cooking - ideal flavor and texture
                </p>
              </div>
              <div className="relative pl-12">
                <div className="absolute left-2 w-4 h-4 bg-orange-500 rounded-full border-4 border-white dark:border-gray-800" />
                <h3 className="font-bold text-gray-900 dark:text-white">Degrading</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Oil quality declining - should be replaced soon
                </p>
              </div>
              <div className="relative pl-12">
                <div className="absolute left-2 w-4 h-4 bg-red-500 rounded-full border-4 border-white dark:border-gray-800" />
                <h3 className="font-bold text-gray-900 dark:text-white">Running Away</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Oil completely degraded - must be discarded
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

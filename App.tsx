
import React, { useState } from 'react';
import { AppSection } from './types';
import LessonSection from './sections/LessonSection';
import TrainerSection from './sections/TrainerSection';

// Using standard function declaration and default React import to resolve JSX namespace issues
export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.LESSON);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold">
              %
            </div>
            <h1 className="text-xl font-bold text-slate-800 hidden sm:block">Мастер Пропорций</h1>
          </div>
          
          <nav className="flex gap-1 bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => setActiveSection(AppSection.LESSON)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                activeSection === AppSection.LESSON 
                ? 'bg-white text-indigo-600 shadow-sm' 
                : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Урок
            </button>
            <button 
              onClick={() => setActiveSection(AppSection.TRAINER)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                activeSection === AppSection.TRAINER 
                ? 'bg-white text-indigo-600 shadow-sm' 
                : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Тренажер
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-4xl mx-auto w-full p-4 sm:p-6">
        {activeSection === AppSection.LESSON && <LessonSection />}
        {activeSection === AppSection.TRAINER && <TrainerSection />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="max-w-4xl mx-auto px-4 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Интерактивный учебник по математике. 6 класс.
        </div>
      </footer>
    </div>
  );
}
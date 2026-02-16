
import React, { useState } from 'react';
import { ProportionDisplay } from '../components/ProportionDisplay';

// Using standard function declaration and default React import to resolve JSX namespace issues
export default function LessonSection() {
  const [showProperty, setShowProperty] = useState(false);

  return (
    <div className="space-y-12 pb-20">
      {/* Introduction */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">1. Что такое пропорция?</h2>
        <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
          <p>
            Отношения <span className="font-mono bg-slate-100 px-1 rounded">3 : 2</span> и <span className="font-mono bg-slate-100 px-1 rounded">12 : 8</span> равны, 
            так как оба результата деления дают <b>1,5</b>.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 py-4 bg-indigo-50 rounded-xl">
             <div className="text-center">
                <div className="text-sm text-slate-500 mb-1">Запись в строчку</div>
                <ProportionDisplay a="3" b="2" c="12" d="8" type="colon" />
             </div>
             <div className="hidden sm:block h-10 w-px bg-slate-300"></div>
             <div className="text-center">
                <div className="text-sm text-slate-500 mb-1">Запись дробью</div>
                <ProportionDisplay a="3" b="2" c="12" d="8" type="slash" />
             </div>
          </div>
          <p className="italic text-center text-indigo-700 bg-indigo-50/50 py-2 rounded">
            «3 относится к 2, как 12 относится к 8»
          </p>
          <div className="p-4 border-l-4 border-indigo-500 bg-indigo-50 mt-4">
            <p className="font-medium">Равенство двух отношений называют <b>пропорцией</b>.</p>
          </div>
        </div>
      </section>

      {/* Terms */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">2. Члены пропорции</h2>
        <div className="space-y-6">
          <p className="text-lg text-slate-700">
            В пропорции различают <b>крайние</b> и <b>средние</b> члены:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-blue-200 rounded-xl p-5 bg-blue-50">
              <h3 className="text-blue-700 font-bold mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span> Крайние члены
              </h3>
              <div className="flex justify-center mb-4">
                <ProportionDisplay a="m" b="k" c="n" d="t" highlight="extremes" />
              </div>
              <p className="text-sm text-slate-600">Это те числа, которые стоят по краям при записи в строчку: <span className="text-blue-600 font-bold">m</span> : k = n : <span className="text-blue-600 font-bold">t</span></p>
            </div>

            <div className="border border-red-200 rounded-xl p-5 bg-red-50">
              <h3 className="text-red-700 font-bold mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-red-600 rounded-full"></span> Средние члены
              </h3>
              <div className="flex justify-center mb-4">
                <ProportionDisplay a="m" b="k" c="n" d="t" highlight="means" />
              </div>
              <p className="text-sm text-slate-600">Это те числа, которые стоят посередине при записи в строчку: m : <span className="text-red-600 font-bold">k</span> = <span className="text-red-600 font-bold">n</span> : t</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Property */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">3. Основное свойство</h2>
        <div className="bg-slate-900 text-white p-6 rounded-xl mb-6 relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-xl font-medium mb-4">
              Произведение крайних членов равно произведению её средних членов.
            </p>
            <div className="flex items-center gap-6 justify-center text-3xl font-mono mt-8">
              <div className="flex flex-col items-center">
                <span className="text-blue-400">m</span>
                <span className="h-px w-full bg-white/30 my-2"></span>
                <span className="text-red-400">k</span>
              </div>
              <span className="text-white/50">=</span>
              <div className="flex flex-col items-center">
                <span className="text-red-400">n</span>
                <span className="h-px w-full bg-white/30 my-2"></span>
                <span className="text-blue-400">t</span>
              </div>
              <span className="text-white/50">⟹</span>
              <div className="flex gap-2">
                <span className="text-blue-400">m</span>
                <span>⋅</span>
                <span className="text-blue-400">t</span>
                <span>=</span>
                <span className="text-red-400">k</span>
                <span>⋅</span>
                <span className="text-red-400">n</span>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 p-4 text-white/5 font-black text-8xl uppercase pointer-events-none">
            Cross
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-slate-700">Проверим на нашем примере:</p>
          <div className="bg-slate-50 p-4 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
            <ProportionDisplay a="3" b="2" c="12" d="8" />
            <div className="flex flex-col gap-2 w-full sm:w-auto">
               <div className="flex justify-between sm:justify-start gap-4">
                 <span className="text-slate-500 text-sm">Крайние:</span>
                 <span className="font-mono font-bold text-blue-600">3 ⋅ 8 = 24</span>
               </div>
               <div className="flex justify-between sm:justify-start gap-4">
                 <span className="text-slate-500 text-sm">Средние:</span>
                 <span className="font-mono font-bold text-red-600">2 ⋅ 12 = 24</span>
               </div>
            </div>
            <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">
              ВЕРНО
            </div>
          </div>
        </div>
      </section>

      {/* Solving Proportions */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">4. Как найти неизвестный член?</h2>
        <div className="space-y-6">
          <div className="p-5 border border-amber-200 bg-amber-50 rounded-xl">
             <h3 className="font-bold text-amber-800 mb-2">Золотое правило:</h3>
             <p className="text-slate-700">Чтобы найти неизвестный член, нужно перемножить "известную диагональ" и разделить на оставшееся число.</p>
          </div>

          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-slate-200 rounded text-xs">A</span> Ищем крайний член (x/3 = 8/2)
              </h4>
              <div className="bg-slate-50 p-4 rounded-lg flex flex-col md:flex-row items-center gap-6">
                <ProportionDisplay a={<span className="text-indigo-600 font-black">x</span>} b="3" c="8" d="2" />
                <div className="hidden md:block text-2xl text-slate-300">→</div>
                <div className="text-lg">
                  <span className="font-bold">x</span> = 
                  <span className="fraction ml-2 inline-flex flex-col align-middle text-center">
                    <span className="border-b border-slate-900">3 ⋅ 8</span>
                    <span>2</span>
                  </span>
                  <span className="ml-2">= 12</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-slate-200 rounded text-xs">B</span> Ищем средний член (1.4/y = 7/4)
              </h4>
              <div className="bg-slate-50 p-4 rounded-lg flex flex-col md:flex-row items-center gap-6">
                <ProportionDisplay a="1,4" b={<span className="text-indigo-600 font-black">y</span>} c="7" d="4" />
                <div className="hidden md:block text-2xl text-slate-300">→</div>
                <div className="text-lg">
                  <span className="font-bold">y</span> = 
                  <span className="fraction ml-2 inline-flex flex-col align-middle text-center">
                    <span className="border-b border-slate-900">1,4 ⋅ 4</span>
                    <span>7</span>
                  </span>
                  <span className="ml-2">= 0,8</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <div className="text-center">
         <button 
           onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
           className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200"
         >
           Готов к практике? Переходи к тренажеру!
         </button>
      </div>
    </div>
  );
}
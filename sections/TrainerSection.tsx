
import React, { useState, useEffect, useCallback } from 'react';
import { ProportionProblem } from '../types';
import { ProportionDisplay } from '../components/ProportionDisplay';

// Using standard function declaration and default React import to resolve JSX namespace issues
export default function TrainerSection() {
  const [problem, setProblem] = useState<ProportionProblem | null>(null);
  const [userInput, setUserInput] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [stats, setStats] = useState({ solved: 0, total: 0 });

  const generateProblem = useCallback(() => {
    // Generate simple whole numbers or decimals
    const types = ['integer', 'decimal'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    let a: number, b: number, c: number, d: number;
    let unknownPos: 'a' | 'b' | 'c' | 'd';
    let answer: number;

    if (type === 'integer') {
      // a/b = c/d  => a*d = b*c
      // pick b, c, d and ensure a = b*c/d is an integer
      d = Math.floor(Math.random() * 10) + 2;
      const multiplier = Math.floor(Math.random() * 5) + 1;
      b = d * multiplier;
      c = Math.floor(Math.random() * 10) + 1;
      a = (b * c) / d;
    } else {
      // Decimal simple case: 1.5 / 3 = 2 / 4
      d = 4;
      b = 3;
      c = 2;
      a = 1.5;
    }

    const positions: Array<'a' | 'b' | 'c' | 'd'> = ['a', 'b', 'c', 'd'];
    unknownPos = positions[Math.floor(Math.random() * positions.length)];
    
    // Use an indexable object to retrieve the answer safely
    const vals: Record<string, number> = { a, b, c, d };
    answer = vals[unknownPos];

    setProblem({
      a: unknownPos === 'a' ? 'x' : a,
      b: unknownPos === 'b' ? 'x' : b,
      c: unknownPos === 'c' ? 'x' : c,
      d: unknownPos === 'd' ? 'x' : d,
      unknownPos,
      answer,
      explanation: `По основному свойству: ${unknownPos === 'a' || unknownPos === 'd' ? 'x · ' + (unknownPos === 'a' ? d : a) + ' = ' + b + ' · ' + c : (unknownPos === 'b' ? a : d) + ' · ' + (unknownPos === 'b' ? d : a) + ' = x · ' + (unknownPos === 'b' ? c : b)}`
    });
    setUserInput('');
    setFeedback(null);
  }, []);

  useEffect(() => {
    generateProblem();
  }, [generateProblem]);

  const checkAnswer = () => {
    if (!problem) return;
    const val = parseFloat(userInput.replace(',', '.'));
    if (isNaN(val)) return;

    if (Math.abs(val - problem.answer) < 0.01) {
      setFeedback('correct');
      setStats(prev => ({ ...prev, solved: prev.solved + 1, total: prev.total + 1 }));
      setTimeout(() => {
        generateProblem();
      }, 1500);
    } else {
      setFeedback('incorrect');
      setStats(prev => ({ ...prev, total: prev.total + 1 }));
    }
  };

  if (!problem) return null;

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Stats Header */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-4">
          <div className="text-sm text-slate-500 uppercase font-bold tracking-wider">Прогресс</div>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <div 
                key={i} 
                className={`w-3 h-3 rounded-full ${i < stats.solved % 5 ? 'bg-green-500' : 'bg-slate-200'}`}
              ></div>
            ))}
          </div>
        </div>
        <div className="text-indigo-600 font-bold">
          {stats.solved} / {stats.total}
        </div>
      </div>

      {/* Problem Card */}
      <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-xl border border-slate-100 text-center relative overflow-hidden">
        {feedback === 'correct' && (
          <div className="absolute inset-0 bg-green-500/10 flex items-center justify-center animate-pulse z-0">
             <div className="text-green-600 font-black text-6xl opacity-20">ВЕРНО!</div>
          </div>
        )}
        
        <div className="relative z-10 space-y-10">
          <h3 className="text-xl text-slate-500 font-medium italic">Найди неизвестный член пропорции:</h3>
          
          <div className="flex justify-center">
            <div className="p-8 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
              <ProportionDisplay a={problem.a} b={problem.b} c={problem.c} d={problem.d} />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-sm mx-auto">
            <div className="relative w-full">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">x =</span>
              <input 
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
                disabled={feedback === 'correct'}
                placeholder="?"
                className={`w-full pl-12 pr-4 py-4 rounded-xl border-2 outline-none transition-all text-xl font-bold text-slate-900 ${
                  feedback === 'incorrect' ? 'border-red-300 bg-red-50 shake' : 
                  feedback === 'correct' ? 'border-green-300 bg-green-50' : 
                  'bg-white border-slate-200 focus:border-indigo-500 shadow-sm'
                }`}
              />
            </div>
            <button 
              onClick={checkAnswer}
              disabled={feedback === 'correct' || !userInput}
              className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all disabled:opacity-50 shadow-lg shadow-indigo-100"
            >
              Проверить
            </button>
          </div>

          {feedback === 'incorrect' && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300">
               <p className="text-red-500 font-medium mb-2">Попробуй еще раз!</p>
               <button 
                 onClick={() => { setFeedback(null); generateProblem(); }}
                 className="text-slate-400 text-sm hover:text-slate-600 underline"
               >
                 Пропустить и показать новый
               </button>
            </div>
          )}
        </div>
      </div>

      {/* Tip */}
      <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 flex gap-4">
        <div className="w-10 h-10 bg-indigo-200 rounded-full flex items-center justify-center text-indigo-700 shrink-0">
          💡
        </div>
        <div>
          <h4 className="font-bold text-indigo-900 mb-1">Совет</h4>
          <p className="text-indigo-800 text-sm leading-relaxed">
            Помни, что <b>произведение крайних равно произведению средних</b>. 
            Если ищешь число внизу, умножь два числа по диагонали и раздели на число вверху!
          </p>
        </div>
      </div>
      
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .shake { animation: shake 0.2s ease-in-out 0s 2; }
      `}</style>
    </div>
  );
}

import React from 'react';
import { Fraction } from './Fraction';

interface ProportionDisplayProps {
  a: React.ReactNode;
  b: React.ReactNode;
  c: React.ReactNode;
  d: React.ReactNode;
  type?: 'colon' | 'slash';
  highlight?: 'extremes' | 'means' | 'none';
}

// Using standard function declaration and default React import to resolve JSX namespace issues
export function ProportionDisplay({ 
  a, b, c, d, 
  type = 'slash',
  highlight = 'none' 
}: ProportionDisplayProps) {
  const isExtreme = highlight === 'extremes';
  const isMean = highlight === 'means';

  if (type === 'colon') {
    return (
      <div className="flex items-center gap-2 text-xl font-medium">
        <span className={isExtreme ? 'text-blue-600 font-bold' : ''}>{a}</span>
        <span>:</span>
        <span className={isMean ? 'text-red-600 font-bold' : ''}>{b}</span>
        <span>=</span>
        <span className={isMean ? 'text-red-600 font-bold' : ''}>{c}</span>
        <span>:</span>
        <span className={isExtreme ? 'text-blue-600 font-bold' : ''}>{d}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-xl font-medium">
      <Fraction 
        num={a} 
        den={b} 
        highlightNum={isExtreme} 
        highlightDen={isMean} 
      />
      <span>=</span>
      <Fraction 
        num={c} 
        den={d} 
        highlightNum={isMean} 
        highlightDen={isExtreme} 
      />
    </div>
  );
}
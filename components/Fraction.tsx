
import React from 'react';

interface FractionProps {
  num: React.ReactNode;
  den: React.ReactNode;
  className?: string;
  highlightNum?: boolean;
  highlightDen?: boolean;
}

// Using standard function declaration and default React import to resolve JSX namespace issues
export function Fraction({ 
  num, 
  den, 
  className = "", 
  highlightNum = false, 
  highlightDen = false 
}: FractionProps) {
  return (
    <div className={`fraction ${className}`}>
      <div className={`fraction-num ${highlightNum ? 'text-blue-600 font-bold' : ''}`}>
        {num}
      </div>
      <div className={`fraction-den ${highlightDen ? 'text-red-600 font-bold' : ''}`}>
        {den}
      </div>
    </div>
  );
}
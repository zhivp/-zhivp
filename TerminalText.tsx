
import React, { useState, useEffect } from 'react';

export const TerminalText: React.FC = () => {
  const [text, setText] = useState('');
  const fullText = 'Специалист в сфере | OSINT';
  
  useEffect(() => {
    let current = '';
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullText.length) {
        current += fullText[i];
        setText(current);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <p className="text-lg md:text-xl font-light text-cyan-500/90 mono tracking-tight">
      <span className="opacity-50 mr-2">{'>'}</span>
      {text}
      <span className="inline-block w-2 h-5 ml-1 bg-cyan-500 animate-pulse align-middle" />
    </p>
  );
};

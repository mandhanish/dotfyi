import React, { useEffect, useState } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
  scrambleColorClass?: string;
  delay?: number;
  charSpeed?: number;
}

const GLYPHS = '!<>-_\\/[]{}—=+*^?#0123456789';

export const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  className = '',
  scrambleColorClass = 'text-fyiBlue',
  delay = 300,
  charSpeed = 50,
}) => {
  const [resolvedIndex, setResolvedIndex] = useState<number>(-1);
  const [activeChar, setActiveChar] = useState<string>('');

  useEffect(() => {
    let intervalId: number;

    const timeoutId = window.setTimeout(() => {
      let currentIndex = 0;
      let iterations = 0;
      const maxIterationsPerChar = 3;

      intervalId = window.setInterval(() => {
        if (currentIndex >= text.length) {
          window.clearInterval(intervalId);
          setResolvedIndex(text.length);
          setActiveChar('');
          return;
        }

        const randomGlyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        setActiveChar(randomGlyph);
        iterations += 1;

        if (iterations >= maxIterationsPerChar) {
          setResolvedIndex(currentIndex);
          currentIndex += 1;
          iterations = 0;
        }
      }, charSpeed);
    }, delay);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, [text, delay, charSpeed]);

  return (
    <span className={className}>
      {text.split('').map((char, idx) => {
        if (idx <= resolvedIndex) {
          return (
            <span key={idx} className="text-fyiBlack">
              {char}
            </span>
          );
        }

        if (idx === resolvedIndex + 1) {
          return (
            <span key={idx} className={scrambleColorClass}>
              {activeChar || char}
            </span>
          );
        }

        return (
          <span key={idx} className="opacity-0">
            {char}
          </span>
        );
      })}
    </span>
  );
};

export default ScrambleText;
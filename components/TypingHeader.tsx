
import React, { useState, useEffect } from 'react';
import { PHRASES } from '../constants';

const TypingHeader: React.FC = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const currentPhrase = PHRASES[phraseIndex].text;
    
    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayText(currentPhrase.substring(0, displayText.length + 1));
        if (displayText.length === currentPhrase.length) {
          setIsDeleting(true);
          setTypingSpeed(2000); // Pause at end
        } else {
          setTypingSpeed(100);
        }
      } else {
        setDisplayText(currentPhrase.substring(0, displayText.length - 1));
        setTypingSpeed(50);
        if (displayText.length === 0) {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
          setTypingSpeed(500);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex, typingSpeed]);

  return (
    <div className="mb-8 mt-4">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
        Welcome back, <span className="text-white">Jordan</span>
      </h1>
      <div className="h-8 flex items-center">
        <p className={`text-lg md:text-xl font-medium transition-colors duration-500 ${PHRASES[phraseIndex].color}`}>
          {displayText}
          <span className="inline-block w-[2px] h-5 ml-1 bg-current animate-pulse align-middle" />
        </p>
      </div>
    </div>
  );
};

export default TypingHeader;

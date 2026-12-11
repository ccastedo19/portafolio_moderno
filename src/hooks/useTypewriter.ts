import { useState, useEffect } from 'react';

interface UseTypewriterOptions {
  words: string[];
  loop?: boolean;
  typeSpeed?: number;
  deleteSpeed?: number;
  delaySpeed?: number;
}

export function useTypewriter({
  words,
  loop = true,
  typeSpeed = 80,
  deleteSpeed = 45,
  delaySpeed = 1600,
}: UseTypewriterOptions) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const currentWord = words[wordIndex % words.length];

    if (!isDeleting) {
      if (text.length < currentWord.length) {
        timer = setTimeout(() => {
          setText(currentWord.slice(0, text.length + 1));
        }, typeSpeed);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, delaySpeed);
      }
    } else {
      if (text.length > 0) {
        timer = setTimeout(() => {
          setText(currentWord.slice(0, text.length - 1));
        }, deleteSpeed);
      } else {
        setIsDeleting(false);
        setWordIndex((prevIndex) => (loop ? (prevIndex + 1) % words.length : prevIndex));
      }
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, loop, typeSpeed, deleteSpeed, delaySpeed]);

  return { text };
}

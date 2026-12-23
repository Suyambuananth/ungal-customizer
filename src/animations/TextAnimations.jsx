import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function SplitTextReveal({
  children,
  as: Tag = 'h2',
  type = 'words',
  className = '',
  stagger = 0.035,
  delay = 0,
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    const split = new SplitType(el, { types: type });
    const targets = type === 'chars' ? split.chars : split.words;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y: 28, opacity: 0, rotateX: -25 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.72,
          stagger,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, el);

    return () => {
      ctx.revert();
      split.revert();
    };
  }, [type, stagger, delay, reduced, children]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

export function BlurRevealText({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(12px)', y: 14 }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TextMaskReveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '105%' }}
        whileInView={{ y: '0%' }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+-/#';

export function ScrambleText({ text, className = '', triggerOnHover = true }) {
  const [display, setDisplay] = useState(text);
  const reduced = useReducedMotion();
  const intervalRef = useRef(null);

  const runScramble = () => {
    if (reduced) return;
    let iteration = 0;
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          })
          .join('')
      );
      iteration += 0.6;
      if (iteration >= text.length) {
        clearInterval(intervalRef.current);
        setDisplay(text);
      }
    }, 24);
  };

  useEffect(() => {
    runScramble();
    return () => clearInterval(intervalRef.current);
  }, [text]);

  return (
    <span
      onMouseEnter={triggerOnHover ? runScramble : undefined}
      className={className}
    >
      {display}
    </span>
  );
}

export function TypewriterText({ phrases = [], className = '' }) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || phrases.length === 0) return;
    const current = phrases[phraseIdx % phrases.length];

    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (charIdx < current.length) {
            setCharIdx((c) => c + 1);
          } else {
            setTimeout(() => setDeleting(true), 1400);
          }
        } else {
          if (charIdx > 0) {
            setCharIdx((c) => c - 1);
          } else {
            setDeleting(false);
            setPhraseIdx((i) => (i + 1) % phrases.length);
          }
        }
      },
      deleting ? 32 : 58
    );

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, phraseIdx, phrases, reduced]);

  const current = phrases[phraseIdx % phrases.length] || '';
  const shown = reduced ? current : current.slice(0, charIdx);

  return (
    <span className={className}>
      {shown}
      {!reduced && (
        <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-raspberry" />
      )}
    </span>
  );
}

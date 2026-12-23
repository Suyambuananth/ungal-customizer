import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function LenisScrollWrapper({ children }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reduced]);

  return children;
}

export function ScrollProgressIndicator() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[70] h-[3px] origin-left bg-raspberry"
      aria-hidden="true"
    />
  );
}

export function ParallaxBlock({ children, speed = 40, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -speed },
        {
          y: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [speed, reduced]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function StudioBackgroundEffects() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Dominant Pistachio Base */}
      <div className="absolute inset-0 bg-pistachio" />

      {/* Architectural Grid */}
      <div className="studio-grid absolute inset-0 opacity-75" />

      {/* Subtle Pistachio-Light & Raspberry Aurora Mesh */}
      <div
        className="aurora-blob absolute -top-32 -left-24 h-[480px] w-[480px] rounded-full opacity-70 animate-float"
        style={{ background: 'radial-gradient(circle, #E2F0D4 0%, transparent 70%)' }}
      />
      <div
        className="aurora-blob absolute top-[28%] -right-28 h-[440px] w-[440px] rounded-full opacity-25"
        style={{ background: 'radial-gradient(circle, #E9145E 0%, transparent 70%)' }}
      />
      <div
        className="aurora-blob absolute bottom-[-120px] left-[22%] h-[520px] w-[520px] rounded-full opacity-55"
        style={{ background: 'radial-gradient(circle, #D6E9C2 0%, transparent 70%)' }}
      />

      {/* Light Beam Accent */}
      <div
        className="absolute -top-24 left-1/3 h-[120vh] w-56 -rotate-12 opacity-20"
        style={{
          background: 'linear-gradient(180deg, rgba(237,246,227,0.7) 0%, transparent 75%)',
        }}
      />

      {/* Floating Studio Micro-Particles */}
      <div className="absolute top-[16%] left-[12%] h-2 w-2 rounded-full bg-raspberry/45 animate-float" />
      <div
        className="absolute top-[52%] left-[84%] h-2.5 w-2.5 rotate-45 bg-ink/25 animate-float"
        style={{ animationDelay: '1.8s' }}
      />
      <div
        className="absolute top-[74%] left-[18%] h-3 w-3 rounded-full border border-raspberry/50 animate-float"
        style={{ animationDelay: '2.9s' }}
      />

      {/* Subtle Paper/Craft Noise Texture */}
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}

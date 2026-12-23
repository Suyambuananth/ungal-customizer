import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useStudio } from '../hooks/useStudioContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function CustomCursorSystem() {
  const { cursorEnabled } = useStudio();
  const reducedMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);
  const trailRefs = useRef([]);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setIsFinePointer(mq.matches);
    const onChange = (e) => setIsFinePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const active = cursorEnabled && isFinePointer && !reducedMotion;

  useEffect(() => {
    if (active) {
      document.body.classList.add('custom-cursor-enabled');
    } else {
      document.body.classList.remove('custom-cursor-enabled');
    }
    return () => document.body.classList.remove('custom-cursor-enabled');
  }, [active]);

  useEffect(() => {
    if (!active) return;

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };
    const trail = Array.from({ length: 6 }, () => ({ x: pos.x, y: pos.y }));
    let rafId;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      setIsVisible(true);

      const target = e.target.closest('a, button, [data-cursor]');
      if (target) {
        setIsHovering(true);
        setCursorText(target.getAttribute('data-cursor') || '');
      } else {
        setIsHovering(false);
        setCursorText('');
      }
    };

    const onLeave = () => setIsVisible(false);

    const animate = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      ring.x += (pos.x - ring.x) * 0.18;
      ring.y += (pos.y - ring.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${ring.x - 180}px, ${ring.y - 180}px, 0)`;
      }

      let prevX = pos.x;
      let prevY = pos.y;
      trail.forEach((pt, idx) => {
        pt.x += (prevX - pt.x) * 0.34;
        pt.y += (prevY - pt.y) * 0.34;
        prevX = pt.x;
        prevY = pt.y;
        const el = trailRefs.current[idx];
        if (el) {
          el.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) scale(${1 - idx * 0.13})`;
        }
      });

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [active]);

  if (!active || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden" aria-hidden="true">
      {/* Cursor Following Ambient Glow */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 h-[360px] w-[360px] rounded-full opacity-25 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle, rgba(233,20,94,0.22) 0%, rgba(226,240,212,0.18) 45%, transparent 72%)',
        }}
      />

      {/* Cursor Trail Particles */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          ref={(el) => (trailRefs.current[i] = el)}
          className="fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-raspberry"
          style={{ opacity: 0.32 - i * 0.045 }}
        />
      ))}

      {/* Outer Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,margin,border-color,background-color] duration-200 ${
          cursorText
            ? '-ml-9 -mt-9 h-[72px] w-[72px] border-raspberry bg-raspberry/90 text-pistachio-50'
            : isHovering
              ? '-ml-6 -mt-6 h-12 w-12 border-raspberry bg-raspberry/15'
              : '-ml-4 -mt-4 h-8 w-8 border-ink/70 bg-transparent'
        }`}
      >
        {cursorText && (
          <span className="font-jakarta text-[10px] font-bold tracking-widest uppercase">
            {cursorText}
          </span>
        )}
      </div>

      {/* Center Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full transition-colors ${
          cursorText ? 'opacity-0' : isHovering ? 'bg-raspberry' : 'bg-ink'
        }`}
      />
    </div>
  );
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  onClick,
  type = 'button',
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reduced = useReducedMotion();

  const handleMouseMove = (e) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 20, mass: 0.4 }}
      whileTap={{ scale: 0.96 }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function Tilt3DCard({ children, className = '', spotlight = true, maxTilt = 7 }) {
  const cardRef = useRef(null);
  const reduced = useReducedMotion();
  const [style, setStyle] = useState({
    rotateX: 0,
    rotateY: 0,
    spotX: 50,
    spotY: 50,
    hovering: false,
  });

  const handleMouseMove = (e) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;
    setStyle({
      rotateX,
      rotateY,
      spotX: px * 100,
      spotY: py * 100,
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setStyle({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50, hovering: false });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`}
      style={{
        transform: `perspective(1000px) rotateX(${style.rotateX}deg) rotateY(${style.rotateY}deg)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {spotlight && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: style.hovering ? 1 : 0,
            background: `radial-gradient(360px circle at ${style.spotX}% ${style.spotY}%, rgba(233, 20, 94, 0.14), rgba(226, 240, 212, 0.18) 45%, transparent 72%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}

export function MouseParallax({ children, strength = 18, className = '' }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      setPos({ x: nx * strength, y: ny * strength });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [strength, reduced]);

  return (
    <div
      className={`transition-transform duration-300 ease-out ${className}`}
      style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
    >
      {children}
    </div>
  );
}

export function InteractiveImageReveal({ src, alt, className = '', imgClassName = '' }) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(12% 0% 12% 0% round 16px)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 16px)', opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden ${className}`}
      data-cursor="INSPECT"
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${imgClassName}`}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </motion.div>
  );
}

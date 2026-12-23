import { Suspense, lazy } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Layers, Cpu, Zap } from 'lucide-react';
import { Cube, PaintBrushBroad, Scissors } from '@phosphor-icons/react';
import { siteConfig } from '../data/siteConfig';
import {
  SplitTextReveal,
  ScrambleText,
  TypewriterText,
  BlurRevealText,
} from '../animations/TextAnimations';
import { MagneticButton, MouseParallax } from '../animations/MouseInteractions';

const Hero3DScene = lazy(() => import('../components/three/Hero3DScene'));

export function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden px-4 pt-6 pb-16 sm:px-6 lg:px-8 lg:pt-10 lg:pb-24">
      <div className="mx-auto max-w-[1380px]">
        <div className="relative grid items-center gap-8 rounded-[2rem] border-2 border-ink bg-pistachio-200/85 p-6 shadow-ink-lg backdrop-blur-md sm:p-10 lg:grid-cols-12 lg:p-12">
          {/* Corner Studio Registration Marks */}
          <span className="absolute top-4 right-5 hidden font-bebas text-sm tracking-[0.25em] text-ink/45 sm:block">
            STUDIO // UC-2026
          </span>

          {/* Left Typography & CTAs */}
          <div className="space-y-6 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-ink bg-pistachio-50 px-4 py-1.5 shadow-ink-sm"
            >
              <Sparkles className="h-4 w-4 text-raspberry" />
              <span className="font-jakarta text-xs font-extrabold tracking-[0.16em] text-ink uppercase">
                <ScrambleText text={siteConfig.brandName} />
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-raspberry" />
              <span className="font-jakarta text-[11px] font-bold text-raspberry uppercase">
                Creative Manufacturing
              </span>
            </motion.div>

            <div className="space-y-2">
              <SplitTextReveal
                as="h1"
                type="words"
                stagger={0.045}
                className="font-space text-4xl leading-[1.02] font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.85rem]"
              >
                YOU DREAM IT.
              </SplitTextReveal>
              <div className="font-space text-4xl leading-[1.02] font-bold tracking-tight sm:text-5xl lg:text-[3.85rem]">
                <span className="brand-gradient-text">WE DESIGN IT.</span>
              </div>
              <SplitTextReveal
                as="div"
                type="words"
                delay={0.18}
                stagger={0.045}
                className="font-space text-4xl leading-[1.02] font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.85rem]"
              >
                WE CREATE IT.
              </SplitTextReveal>
            </div>

            <BlurRevealText delay={0.22} className="space-y-2">
              <p className="font-syne text-xl font-bold text-ink sm:text-2xl">
                {siteConfig.supportingText}
              </p>
              <div className="flex flex-wrap items-center gap-2 font-inter text-sm font-medium text-ink/80 sm:text-base">
                <span>Precision studio crafting in</span>
                <span className="rounded-lg border border-ink/30 bg-pistachio-50 px-2.5 py-0.5 font-jakarta text-xs font-bold text-raspberry sm:text-sm">
                  <TypewriterText
                    phrases={[
                      '3D Printing & Prototypes',
                      'Sublimation Gifts & Apparel',
                      'CO2 Laser Cutting & MDR Boxes',
                      'CNC Wood & Plate Milling',
                    ]}
                  />
                </span>
              </div>
            </BlurRevealText>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton
                onClick={() => navigate('/products')}
                className="group inline-flex items-center gap-2.5 rounded-2xl border-2 border-ink bg-raspberry px-6 py-3.5 font-jakarta text-sm font-bold text-pistachio-50 shadow-ink transition-all hover:-translate-y-0.5 hover:bg-ink hover:text-pistachio-100"
              >
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>

              <MagneticButton
                onClick={() => navigate('/services')}
                className="inline-flex items-center gap-2.5 rounded-2xl border-2 border-ink bg-pistachio-50 px-6 py-3.5 font-jakarta text-sm font-bold text-ink shadow-ink-sm transition-all hover:-translate-y-0.5 hover:border-raspberry hover:bg-pistachio-100 hover:text-raspberry"
              >
                <span>Our Services</span>
                <Layers className="h-4 w-4 text-raspberry" />
              </MagneticButton>
            </div>

            {/* Capability Mini Pills */}
            <div className="grid grid-cols-2 gap-2.5 pt-3 sm:grid-cols-4">
              {[
                { icon: Cube, label: '3D Printing' },
                { icon: PaintBrushBroad, label: 'Sublimation' },
                { icon: Scissors, label: 'CO2 Laser' },
                { icon: Cpu, label: 'CNC Milling' },
              ].map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.label}
                    className="flex items-center gap-2 rounded-xl border border-ink/25 bg-pistachio-100/90 px-3 py-2 font-jakarta text-xs font-bold text-ink"
                  >
                    <Icon weight="duotone" className="h-4 w-4 shrink-0 text-raspberry" />
                    <span>{cap.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Interactive 3D Hero Showcase */}
          <div className="relative h-[360px] sm:h-[430px] lg:col-span-5 lg:h-[500px]">
            <div className="absolute inset-0 rounded-3xl border-2 border-ink bg-gradient-to-br from-pistachio-100 via-pistachio-300 to-pistachio-500 shadow-ink" />

            {/* Floating Studio Telemetry Chips */}
            <MouseParallax strength={14} className="pointer-events-none absolute top-4 left-4 z-10">
              <div className="rounded-xl border border-ink bg-pistachio-50/95 px-3 py-1.5 shadow-ink-sm">
                <div className="font-jakarta text-[10px] font-bold tracking-wider text-raspberry uppercase">
                  Interactive 3D Stage
                </div>
                <div className="font-space text-xs font-bold text-ink">
                  Drag to orbit · Mouse lit
                </div>
              </div>
            </MouseParallax>

            <MouseParallax
              strength={-16}
              className="pointer-events-none absolute right-4 bottom-4 z-10"
            >
              <div className="flex items-center gap-2 rounded-xl border border-ink bg-ink px-3 py-2 text-pistachio-100 shadow-ink-sm">
                <Zap className="h-3.5 w-3.5 text-raspberry" />
                <span className="font-jakarta text-[11px] font-bold">
                  ±0.05mm Tolerance Ready
                </span>
              </div>
            </MouseParallax>

            <div className="relative z-[5] h-full w-full">
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center font-jakarta text-sm font-bold text-ink">
                    Initializing 3D Studio Canvas...
                  </div>
                }
              >
                <Hero3DScene />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

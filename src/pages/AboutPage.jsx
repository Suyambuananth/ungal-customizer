import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Compass, Cpu, HeartHandshake } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SplitTextReveal, BlurRevealText, TextMaskReveal } from '../animations/TextAnimations';
import { Tilt3DCard, MagneticButton } from '../animations/MouseInteractions';

const About3DScene = lazy(() => import('../components/three/About3DScene'));

export default function AboutPage() {
  return (
    <main className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px] space-y-14">
        {/* Central Statement Hero with Floating 3D Objects & Interactive Lighting */}
        <section className="relative flex min-h-[540px] flex-col items-center justify-center overflow-hidden rounded-[2.25rem] border-2 border-ink bg-pistachio-200 px-6 py-16 text-center shadow-ink-lg sm:px-12">
          {/* Interactive 3D Floating Backdrop */}
          <div className="absolute inset-0 z-0 opacity-90">
            <Suspense fallback={null}>
              <About3DScene />
            </Suspense>
          </div>

          <div className="relative z-10 max-w-4xl space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mx-auto inline-flex items-center gap-2 rounded-full border-2 border-ink bg-pistachio-50 px-4 py-1.5 shadow-ink-sm"
            >
              <Sparkles className="h-4 w-4 text-raspberry" />
              <span className="font-jakarta text-xs font-extrabold tracking-[0.2em] text-ink uppercase">
                Our Brand Philosophy
              </span>
            </motion.div>

            <div className="space-y-2">
              <SplitTextReveal
                as="h1"
                type="chars"
                stagger={0.028}
                className="font-space text-4xl leading-none font-bold tracking-tight text-ink sm:text-6xl lg:text-7xl"
              >
                YOU DREAM IT.
              </SplitTextReveal>
              <div className="font-space text-4xl leading-none font-bold tracking-tight sm:text-6xl lg:text-7xl">
                <span className="brand-gradient-text">WE DESIGN IT.</span>
              </div>
              <SplitTextReveal
                as="div"
                type="chars"
                delay={0.22}
                stagger={0.028}
                className="font-space text-4xl leading-none font-bold tracking-tight text-ink sm:text-6xl lg:text-7xl"
              >
                WE CREATE IT.
              </SplitTextReveal>
            </div>

            <BlurRevealText delay={0.3}>
              <p className="mx-auto max-w-2xl rounded-2xl border border-ink/20 bg-pistachio-100/85 px-5 py-3 font-inter text-base leading-relaxed text-ink/90 backdrop-blur-sm sm:text-lg">
                {siteConfig.supportingText} Every curve, layer, laser kerf, and sublimation print at{' '}
                <strong>UNGAL CUSTOMIZER</strong> exists to transform fleeting ideas into tactile
                objects built to last.
              </p>
            </BlurRevealText>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link to="/products">
                <MagneticButton className="inline-flex items-center gap-2 rounded-2xl border-2 border-ink bg-raspberry px-6 py-3.5 font-jakarta text-sm font-bold text-pistachio-50 shadow-ink transition-colors hover:bg-ink">
                  Explore Our Creations <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </Link>
              <Link
                to="/contact"
                className="rounded-2xl border-2 border-ink bg-pistachio-50 px-6 py-3.5 font-jakarta text-sm font-bold text-ink shadow-ink-sm hover:border-raspberry hover:text-raspberry"
              >
                Connect With Studio
              </Link>
            </div>
          </div>
        </section>

        {/* Creative Company Introduction */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border-2 border-ink bg-pistachio-100 p-7 shadow-ink sm:p-10 lg:col-span-7">
            <span className="font-jakarta text-xs font-bold tracking-[0.2em] text-raspberry uppercase">
              Creative Manufacturing Studio
            </span>
            <SplitTextReveal as="h2" className="mt-2 font-space text-3xl font-bold text-ink">
              Built for Makers, Dreamers, Gift-Givers & Visionary Brands
            </SplitTextReveal>
            <div className="mt-4 space-y-4 font-inter text-sm leading-relaxed text-ink/85 sm:text-base">
              <TextMaskReveal>
                <p>
                  We founded <strong>UNGAL CUSTOMIZER</strong> to bridge the gap between industrial
                  fabrication workshops and boutique personalization studios. Traditional factories
                  demand massive minimum orders; generic gift shops offer shallow stickers on mass
                  blanks.
                </p>
              </TextMaskReveal>
              <TextMaskReveal delay={0.1}>
                <p>
                  Inside our studio, additive 3D printing, heat-infused sublimation, architectural
                  plate printing, 100W CO2 laser optics, and multi-axis CNC milling collaborate on
                  a single seamless bench—allowing us to craft a single deeply personal keepsake
                  with the same rigor as a 500-piece corporate release.
                </p>
              </TextMaskReveal>
            </div>
          </div>

          <div className="grid gap-4 lg:col-span-5">
            {[
              {
                icon: Compass,
                title: '01 · You Dream It',
                text: 'Bring a celebration milestone, a product prototype sketch, or a bold studio identity idea.',
              },
              {
                icon: Cpu,
                title: '02 · We Design It',
                text: 'Our CAD artists and graphic specialists prepare crisp 3D meshes, vector paths, and digital proofs.',
              },
              {
                icon: HeartHandshake,
                title: '03 · We Create It',
                text: 'Printed, lasered, carved, hand-finished, and packed in our signature Pistachio & Raspberry standard.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Tilt3DCard
                  key={item.title}
                  className="flex items-start gap-4 rounded-3xl border-2 border-ink bg-pistachio-300/80 p-5 shadow-ink-sm"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-raspberry text-pistachio-50">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-sora text-lg font-bold text-ink">{item.title}</h3>
                    <p className="mt-1 font-inter text-xs leading-relaxed text-ink/80 sm:text-sm">
                      {item.text}
                    </p>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}

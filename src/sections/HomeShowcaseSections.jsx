import { useState, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  RotateCw,
  Box,
  Sparkles,
  Flame,
  Clock,
  Check,
} from 'lucide-react';
import { PRODUCTS } from '../data/productsData';
import { SERVICES } from '../data/servicesData';
import { ProductCard } from '../components/ProductCard';
import { SplitTextReveal, TextMaskReveal } from '../animations/TextAnimations';
import { Tilt3DCard, MagneticButton } from '../animations/MouseInteractions';

const InteractiveProduct3D = lazy(() => import('../components/three/InteractiveProduct3D'));

const SHOWCASE_MODELS = [
  {
    id: 'vase',
    label: '3D Printed Luminaire',
    process: 'FDM / SLA · 0.12mm Layer',
    description: 'Organic Voronoi & parametric geometry printed to order.',
  },
  {
    id: 'mug',
    label: 'Sublimation Mug',
    process: '1440 DPI Thermal Fusion',
    description: 'Full-wrap permanent artwork bonded onto AAA ceramic.',
  },
  {
    id: 'plaque',
    label: 'Metal & Wood Plate',
    process: 'UV Cured + Brushed Alloy',
    description: 'Executive signage and commemorative multi-layer plaques.',
  },
  {
    id: 'trophy',
    label: 'Laser Acrylic Trophy',
    process: 'CO2 100W Flame-Polished',
    description: 'Razor-sharp faceted acrylic prism on hardwood plinth.',
  },
  {
    id: 'box',
    label: 'Laser MDR Keepsake Box',
    process: 'Precision Finger-Joint Cut',
    description: 'Bespoke gift packaging with filigree lid engraving.',
  },
  {
    id: 'gear',
    label: 'CNC Precision Component',
    process: '24,000 RPM 3-Axis Mill',
    description: 'Machined hardware, emblems, and relief panels.',
  },
];

const FINISH_SWATCHES = [
  { name: 'Studio Ink', hex: '#141414' },
  { name: 'Raspberry Accent', hex: '#E9145E' },
  { name: 'Deep Pistachio', hex: '#72964D' },
  { name: 'Pale Ivory', hex: '#E2F0D4' },
];

export function CompanyIntroSection() {
  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px]">
        {/* Kinetic Marquee Banner */}
        <div className="mb-12 overflow-hidden rounded-2xl border-2 border-ink bg-ink py-3 text-pistachio-100 shadow-ink-sm">
          <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap font-bebas text-xl tracking-[0.2em]">
            {[...Array(2)].map((_, copyIdx) => (
              <div key={copyIdx} className="flex items-center gap-8">
                <span>3D PRINTING</span>
                <span className="text-raspberry">✦</span>
                <span>SUBLIMATION PRINTING</span>
                <span className="text-raspberry">✦</span>
                <span>PLATE PRINTING</span>
                <span className="text-raspberry">✦</span>
                <span>CO2 LASER CUTTING & ENGRAVING</span>
                <span className="text-raspberry">✦</span>
                <span>CNC MANUFACTURING</span>
                <span className="text-raspberry">✦</span>
                <span>PERSONALIZED GIFTS</span>
                <span className="text-raspberry">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* Company Introduction Grid */}
        <div className="grid items-center gap-8 rounded-3xl border-2 border-ink bg-pistachio-100/90 p-6 shadow-ink sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink bg-pistachio-300 px-3 py-1 font-jakarta text-xs font-bold tracking-wider text-ink uppercase">
              <Sparkles className="h-3.5 w-3.5 text-raspberry" />
              About The Studio
            </span>
            <SplitTextReveal
              as="h2"
              type="words"
              className="mt-4 font-space text-3xl leading-tight font-bold text-ink sm:text-4xl"
            >
              Where Digital Imagination Meets Physical Craftsmanship.
            </SplitTextReveal>
          </div>
          <div className="space-y-4 lg:col-span-7">
            <TextMaskReveal>
              <p className="font-inter text-base leading-relaxed text-ink/85 sm:text-lg">
                <strong>UNGAL CUSTOMIZER</strong> is a next-generation creative manufacturing and
                personalization studio. Whether you are an engineer needing a tight-tolerance 3D
                prototype, a founder ordering bespoke MDR gift boxes, or someone crafting a
                one-of-one keepsake, we bring additive, laser, sublimation, and CNC fabrication
                under one roof.
              </p>
            </TextMaskReveal>
            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              {[
                { num: '06', label: 'Fabrication Disciplines' },
                { num: '1-of-1', label: 'No Minimum Order' },
                { num: '12 Hr', label: 'Digital Proof Turnaround' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border-2 border-ink bg-pistachio-200 p-4"
                >
                  <div className="font-bebas text-3xl tracking-wider text-raspberry">
                    {stat.num}
                  </div>
                  <div className="font-jakarta text-xs font-bold text-ink">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Interactive3DShowcaseSection() {
  const [activeModel, setActiveModel] = useState(SHOWCASE_MODELS[0]);
  const [finishColor, setFinishColor] = useState(FINISH_SWATCHES[0].hex);
  const [autoRotate, setAutoRotate] = useState(true);

  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-jakarta text-xs font-bold tracking-[0.2em] text-raspberry uppercase">
              360° Interactive Studio
            </span>
            <SplitTextReveal as="h2" className="mt-1 font-space text-3xl font-bold text-ink sm:text-4xl">
              Interactive 3D Product Showcase
            </SplitTextReveal>
          </div>
          <p className="max-w-md font-inter text-sm text-ink/75">
            Inspect our fabrication geometries from every angle. Switch product forms, test studio
            finishes, and drag to rotate 360°.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-3xl border-2 border-ink bg-pistachio-200 shadow-ink lg:grid-cols-12">
          {/* Left Controls */}
          <div className="flex flex-col justify-between gap-6 border-b-2 border-ink p-6 lg:col-span-5 lg:border-r-2 lg:border-b-0 sm:p-8">
            <div className="space-y-3">
              <div className="font-jakarta text-xs font-bold tracking-wider text-ink/70 uppercase">
                1. Choose Fabrication Model
              </div>
              <div className="grid grid-cols-2 gap-2">
                {SHOWCASE_MODELS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveModel(m)}
                    className={`rounded-xl border-2 px-3 py-2.5 text-left font-jakarta text-xs font-bold transition-all ${
                      activeModel.id === m.id
                        ? 'border-ink bg-raspberry text-pistachio-50 shadow-ink-sm'
                        : 'border-ink/25 bg-pistachio-100 text-ink hover:border-ink'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="font-jakarta text-xs font-bold tracking-wider text-ink/70 uppercase">
                2. Primary Finish Swatch
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {FINISH_SWATCHES.map((sw) => (
                  <button
                    key={sw.hex}
                    type="button"
                    onClick={() => setFinishColor(sw.hex)}
                    className={`flex items-center gap-2 rounded-full border-2 px-3 py-1.5 font-jakarta text-xs font-bold transition-transform ${
                      finishColor === sw.hex
                        ? 'scale-105 border-raspberry bg-pistachio-50 text-ink shadow-ink-sm'
                        : 'border-ink/30 bg-pistachio-100 text-ink'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-ink"
                      style={{ backgroundColor: sw.hex }}
                    />
                    {sw.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border-2 border-ink bg-pistachio-100 p-4">
              <div className="font-jakarta text-[11px] font-bold tracking-wider text-raspberry uppercase">
                {activeModel.process}
              </div>
              <h3 className="mt-1 font-sora text-lg font-bold text-ink">{activeModel.label}</h3>
              <p className="mt-1 font-inter text-xs leading-relaxed text-ink/75">
                {activeModel.description}
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-ink/15 pt-3">
                <button
                  type="button"
                  onClick={() => setAutoRotate((r) => !r)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-ink bg-pistachio-200 px-3 py-1.5 font-jakarta text-xs font-bold text-ink hover:bg-ink hover:text-pistachio-100"
                >
                  <RotateCw className={`h-3.5 w-3.5 ${autoRotate ? 'animate-spin-slow' : ''}`} />
                  Auto-Orbit: {autoRotate ? 'ON' : 'OFF'}
                </button>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1 font-jakarta text-xs font-bold text-raspberry hover:underline"
                >
                  Customize Yours <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right 360 Viewport */}
          <div className="relative flex min-h-[380px] items-center justify-center bg-gradient-to-br from-pistachio-100 via-pistachio-300 to-pistachio-500 lg:col-span-7 lg:min-h-[460px]">
            <div className="pointer-events-none absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-ink bg-pistachio-50/90 px-3 py-1 font-jakarta text-[11px] font-bold text-ink">
              <Box className="h-3.5 w-3.5 text-raspberry" />
              360° Interactive Orbit
            </div>
            <Suspense
              fallback={
                <div className="font-jakarta text-sm font-bold text-ink">
                  Loading 3D Model...
                </div>
              }
            >
              <InteractiveProduct3D
                modelType={activeModel.id}
                finishColor={finishColor}
                autoRotate={autoRotate}
                className="h-[380px] w-full lg:h-[460px]"
              />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturedProductsSection() {
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-jakarta text-xs font-bold tracking-[0.2em] text-raspberry uppercase">
              Studio Curated
            </span>
            <SplitTextReveal as="h2" className="mt-1 font-space text-3xl font-bold text-ink sm:text-4xl">
              Featured Products
            </SplitTextReveal>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-ink bg-pistachio-100 px-4 py-2 font-jakarta text-xs font-bold text-ink shadow-ink-sm transition-colors hover:bg-raspberry hover:text-pistachio-50"
          >
            Explore All 5 Categories <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrendingProductsSection() {
  const trending = PRODUCTS.filter((p) => p.trending).slice(0, 4);

  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px] rounded-3xl border-2 border-ink bg-pistachio-300/75 p-6 shadow-ink sm:p-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 font-jakarta text-xs font-bold tracking-[0.2em] text-raspberry uppercase">
              <Flame className="h-4 w-4" />
              Most Ordered This Week
            </span>
            <SplitTextReveal as="h2" className="mt-1 font-space text-3xl font-bold text-ink sm:text-4xl">
              Trending Creations
            </SplitTextReveal>
          </div>
          <Link
            to="/products"
            className="font-jakarta text-xs font-bold text-ink underline decoration-raspberry decoration-2 underline-offset-4 hover:text-raspberry"
          >
            Filter by Price & Category →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trending.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function OurServicesSection() {
  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px]">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Sticky Intro Column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32 space-y-4">
              <span className="font-jakarta text-xs font-bold tracking-[0.2em] text-raspberry uppercase">
                End-To-End Studio
              </span>
              <SplitTextReveal
                as="h2"
                className="font-space text-3xl leading-tight font-bold text-ink sm:text-4xl"
              >
                Our Manufacturing & Personalization Services
              </SplitTextReveal>
              <p className="font-inter text-sm leading-relaxed text-ink/80">
                Every discipline is operated in-house for tight quality control, rapid 24–72 hour
                turnarounds, and seamless multi-material customization.
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-ink bg-ink px-5 py-3 font-jakarta text-xs font-bold text-pistachio-100 shadow-ink-sm transition-colors hover:border-raspberry hover:bg-raspberry hover:text-pistachio-50"
              >
                Start Custom Order <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Service Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {SERVICES.map((srv, idx) => (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.08 }}
              >
                <Tilt3DCard className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border-2 border-ink bg-pistachio-100 p-5 shadow-ink-sm hover:shadow-ink">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="font-bebas text-3xl text-raspberry">{srv.code}</span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-ink bg-pistachio-200 px-2.5 py-0.5 font-jakarta text-[10px] font-bold text-ink">
                        <Clock className="h-3 w-3 text-raspberry" />
                        {srv.turnaround}
                      </span>
                    </div>
                    <h3 className="font-sora text-lg font-bold text-ink">{srv.title}</h3>
                    <p className="font-jakarta text-xs font-semibold text-raspberry">
                      {srv.subtitle}
                    </p>
                    <p className="mt-2.5 font-inter text-xs leading-relaxed text-ink/80 sm:text-sm">
                      {srv.description}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-ink/15 pt-3">
                    {srv.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 font-jakarta text-xs font-semibold text-ink/85"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-raspberry" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

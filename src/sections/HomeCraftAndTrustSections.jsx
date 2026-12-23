import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ShieldCheck,
  Sparkles,
  Gauge,
  Palette,
  Star,
  Tag,
  ArrowRight,
  Copy,
} from 'lucide-react';
import { CAPABILITIES_METRICS } from '../data/servicesData';
import { GALLERY_ITEMS } from '../data/galleryData';
import { useStudio } from '../hooks/useStudioContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SplitTextReveal } from '../animations/TextAnimations';
import {
  InteractiveImageReveal,
  Tilt3DCard,
  MagneticButton,
} from '../animations/MouseInteractions';
import { ParallaxBlock } from '../animations/ScrollEffects';

gsap.registerPlugin(ScrollTrigger);

export function ManufacturingCapabilitiesSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || reduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const scrollDistance = track.scrollWidth - section.clientWidth + 48;
        if (scrollDistance > 0) {
          gsap.to(track, {
            x: -scrollDistance,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 18%',
              end: () => `+=${scrollDistance}`,
              scrub: 0.9,
              pin: true,
              anticipatePin: 1,
            },
          });
        }
      });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} className="overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-jakarta text-xs font-bold tracking-[0.2em] text-raspberry uppercase">
              Industrial Precision
            </span>
            <SplitTextReveal as="h2" className="mt-1 font-space text-3xl font-bold text-ink sm:text-4xl">
              Manufacturing Capabilities
            </SplitTextReveal>
          </div>
          <span className="rounded-full border border-ink bg-pistachio-100 px-3.5 py-1 font-jakarta text-xs font-bold text-ink">
            Scroll to glide through studio specs →
          </span>
        </div>

        {/* Horizontal Scroll Track on Desktop / Grid on Mobile */}
        <div
          ref={trackRef}
          className="grid gap-5 sm:grid-cols-2 lg:flex lg:w-max lg:flex-nowrap lg:gap-6"
        >
          {CAPABILITIES_METRICS.map((item, idx) => (
            <div
              key={item.label}
              className="flex flex-col justify-between rounded-3xl border-2 border-ink bg-pistachio-100 p-6 shadow-ink lg:w-[320px] lg:shrink-0"
            >
              <div className="flex items-center justify-between">
                <span className="font-bebas text-2xl text-ink/40">0{idx + 1}</span>
                <span className="h-3 w-3 rounded-full bg-raspberry" />
              </div>
              <div className="my-6">
                <div className="font-bebas text-5xl tracking-wide text-ink">{item.value}</div>
                <div className="mt-1 font-sora text-lg font-bold text-raspberry">{item.label}</div>
              </div>
              <p className="border-t border-ink/15 pt-3 font-inter text-xs font-medium text-ink/75">
                {item.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LatestCreationsSection() {
  const { openSettings } = useStudio();
  const showcase = GALLERY_ITEMS.slice(0, 4);

  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-jakarta text-xs font-bold tracking-[0.2em] text-raspberry uppercase">
              Fresh Off The Machines
            </span>
            <SplitTextReveal as="h2" className="mt-1 font-space text-3xl font-bold text-ink sm:text-4xl">
              Latest Creations
            </SplitTextReveal>
          </div>
          <button
            type="button"
            onClick={() => openSettings('gallery')}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-ink bg-pistachio-100 px-4 py-2 font-jakarta text-xs font-bold text-ink shadow-ink-sm transition-colors hover:bg-raspberry hover:text-pistachio-50"
          >
            Open Full Studio Gallery →
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {showcase.map((item, idx) => (
            <ParallaxBlock key={item.id} speed={idx % 2 === 0 ? 14 : -14}>
              <div
                onClick={() => openSettings('gallery')}
                className="cursor-pointer overflow-hidden rounded-3xl border-2 border-ink bg-pistachio-100 p-3 shadow-ink-sm transition-transform hover:-translate-y-1 hover:shadow-ink"
              >
                <InteractiveImageReveal
                  src={item.image}
                  alt={item.title}
                  className="aspect-[4/3] rounded-2xl border border-ink/20"
                />
                <div className="px-1 pt-3 pb-1">
                  <span className="font-jakarta text-[10px] font-bold tracking-wider text-raspberry uppercase">
                    {item.category}
                  </span>
                  <h3 className="mt-0.5 font-sora text-sm font-bold text-ink">{item.title}</h3>
                  <p className="font-inter text-xs text-ink/70">{item.process}</p>
                </div>
              </div>
            </ParallaxBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUsSection() {
  const pillars = [
    {
      icon: Gauge,
      title: 'Zero-Compromise Precision',
      text: 'Calibrated SLA/FDM printers, 100W CO2 optics, and 24K RPM spindles ensure crisp tolerances on every piece.',
    },
    {
      icon: Palette,
      title: 'Design-First Collaboration',
      text: 'Upload a rough sketch or STL—our creative engineers build a digital proof before fabrication begins.',
    },
    {
      icon: Sparkles,
      title: 'True 1-of-1 Personalization',
      text: 'Custom monograms, QR keepsakes, portraits, and brand emblems crafted for a single gift or 500-unit run.',
    },
    {
      icon: ShieldCheck,
      title: 'Studio-Grade QC & Packaging',
      text: 'Every item is hand-inspected, edge-finished, and packed in shock-safe cartons for tracked delivery.',
    },
  ];

  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-8 text-center">
          <span className="font-jakarta text-xs font-bold tracking-[0.2em] text-raspberry uppercase">
            The UNGAL Standard
          </span>
          <SplitTextReveal as="h2" className="mt-1 font-space text-3xl font-bold text-ink sm:text-4xl">
            Why Creators & Brands Choose Us
          </SplitTextReveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <Tilt3DCard
                key={p.title}
                className="rounded-3xl border-2 border-ink bg-pistachio-100 p-6 shadow-ink-sm"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink bg-raspberry text-pistachio-50">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-sora text-lg font-bold text-ink">{p.title}</h3>
                <p className="mt-2 font-inter text-sm leading-relaxed text-ink/80">{p.text}</p>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SpecialOffersSection() {
  const { showToast } = useStudio();

  const copyCode = () => {
    navigator.clipboard?.writeText('DREAM15');
    showToast('Studio promo code DREAM15 copied!');
  };

  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px]">
        <div className="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-raspberry p-7 text-pistachio-50 shadow-ink-lg sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-pistachio-50/40 bg-ink/20 px-3 py-1 font-jakarta text-xs font-bold tracking-wider uppercase">
                <Tag className="h-3.5 w-3.5" />
                Limited Studio Offer
              </span>
              <h2 className="font-space text-3xl leading-tight font-bold text-pistachio-50 sm:text-4xl">
                15% Off First Custom 3D Print, Laser MDR Box, or Gift Bundle
              </h2>
              <p className="max-w-2xl font-inter text-sm text-pistachio-50/90 sm:text-base">
                Plus complimentary 3D digital proof design on orders above ₹1,999. Ideal for
                birthdays, studio launches, and corporate gifting kits.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              <button
                type="button"
                onClick={copyCode}
                className="inline-flex items-center gap-2.5 rounded-2xl border-2 border-ink bg-pistachio-100 px-5 py-3 font-space text-base font-bold text-ink shadow-ink-sm transition-transform hover:-translate-y-0.5"
              >
                <span>CODE: DREAM15</span>
                <Copy className="h-4 w-4 text-raspberry" />
              </button>
              <Link to="/services">
                <MagneticButton className="inline-flex items-center gap-2 rounded-2xl border-2 border-pistachio-50 bg-ink px-6 py-3 font-jakarta text-xs font-bold text-pistachio-100 transition-colors hover:bg-pistachio-50 hover:text-ink">
                  Claim Offer on Custom Order
                  <ArrowRight className="h-4 w-4 text-raspberry" />
                </MagneticButton>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CustomerTestimonialsSection() {
  const { reviews, openSettings } = useStudio();

  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-jakarta text-xs font-bold tracking-[0.2em] text-raspberry uppercase">
              Verified Client Love
            </span>
            <SplitTextReveal as="h2" className="mt-1 font-space text-3xl font-bold text-ink sm:text-4xl">
              Customer Testimonials
            </SplitTextReveal>
          </div>
          <button
            type="button"
            onClick={() => openSettings('reviews')}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-ink bg-pistachio-100 px-4 py-2 font-jakarta text-xs font-bold text-ink shadow-ink-sm hover:bg-raspberry hover:text-pistachio-50"
          >
            Read All & Write a Review →
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.slice(0, 4).map((rev) => (
            <Tilt3DCard
              key={rev.id}
              className="flex flex-col justify-between rounded-3xl border-2 border-ink bg-pistachio-100 p-5 shadow-ink-sm"
            >
              <div>
                <div className="mb-3 flex items-center gap-0.5 text-raspberry">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="font-inter text-sm leading-relaxed text-ink/85">“{rev.comment}”</p>
              </div>
              <div className="mt-5 border-t border-ink/15 pt-3">
                <div className="font-sora text-sm font-bold text-ink">{rev.name}</div>
                <div className="font-jakarta text-[11px] font-semibold text-ink/65">
                  {rev.role}
                </div>
                <span className="mt-1.5 inline-block rounded-full bg-pistachio-300 px-2.5 py-0.5 font-jakarta text-[10px] font-bold text-ink">
                  {rev.product}
                </span>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}

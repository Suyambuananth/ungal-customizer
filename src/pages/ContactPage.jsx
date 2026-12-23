import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Phone, Clock, Sparkles } from 'lucide-react';
import { WhatsappLogo, InstagramLogo } from '@phosphor-icons/react';
import { siteConfig } from '../data/siteConfig';
import { buildWhatsAppLink } from '../utils/formatters';
import { SplitTextReveal } from '../animations/TextAnimations';
import { Tilt3DCard, MagneticButton } from '../animations/MouseInteractions';

export default function ContactPage() {
  const [waMessage, setWaMessage] = useState(
    'Hello UNGAL CUSTOMIZER! I would love to customize a product / get a quote.'
  );

  return (
    <main className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px] space-y-10">
        {/* Heading */}
        <section className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-pistachio-100 px-4 py-1.5 font-jakarta text-xs font-bold tracking-[0.18em] text-raspberry uppercase shadow-ink-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Direct Studio Channels
          </span>
          <SplitTextReveal as="h1" className="mt-4 font-space text-4xl font-bold text-ink sm:text-5xl">
            Let’s Build Your Custom Creation
          </SplitTextReveal>
          <p className="mx-auto mt-2 max-w-xl font-inter text-sm text-ink/80 sm:text-base">
            Connect instantly with our creative engineers on WhatsApp or explore daily behind-the-scenes
            drops and DM us on Instagram.
          </p>
        </section>

        {/* Two Large Interactive Cards: WHATSAPP & INSTAGRAM */}
        <section className="grid gap-8 lg:grid-cols-2">
          {/* WHATSAPP CARD */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Tilt3DCard className="group flex h-full flex-col justify-between rounded-[2rem] border-2 border-ink bg-pistachio-100 p-7 shadow-ink transition-all hover:shadow-ink-lg sm:p-10">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-ink bg-raspberry text-pistachio-50 shadow-ink-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <WhatsappLogo weight="fill" className="h-9 w-9" />
                  </div>
                  <span className="rounded-full border border-ink bg-pistachio-200 px-3.5 py-1 font-jakarta text-xs font-bold text-ink uppercase">
                    Instant Quotes & Proofs
                  </span>
                </div>

                <div>
                  <h2 className="font-space text-3xl font-bold text-ink sm:text-4xl">WHATSAPP</h2>
                  <p className="mt-1 font-jakarta text-sm font-bold text-raspberry">
                    {siteConfig.whatsappDisplay}
                  </p>
                  <p className="mt-3 font-inter text-sm leading-relaxed text-ink/80 sm:text-base">
                    Send your reference photos, STL/SVG specifications, gift ideas, or bulk batch
                    quantities directly to our studio desk for rapid quotes and digital proofs.
                  </p>
                </div>

                <div>
                  <label className="mb-1.5 block font-jakarta text-xs font-bold text-ink uppercase">
                    Quick Message Preview
                  </label>
                  <textarea
                    rows={3}
                    value={waMessage}
                    onChange={(e) => setWaMessage(e.target.value)}
                    className="w-full rounded-2xl border-2 border-ink bg-pistachio-50 px-4 py-3 font-inter text-sm text-ink focus:border-raspberry focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 pt-2">
                <a
                  href={buildWhatsAppLink(siteConfig.whatsappNumber, waMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="block"
                >
                  <MagneticButton className="flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-ink bg-raspberry px-6 py-4 font-jakarta text-base font-bold text-pistachio-50 shadow-ink transition-all hover:bg-ink">
                    <WhatsappLogo weight="fill" className="h-5 w-5" />
                    <span>Message on WhatsApp</span>
                    <ArrowUpRight className="h-5 w-5" />
                  </MagneticButton>
                </a>
              </div>
            </Tilt3DCard>
          </motion.div>

          {/* INSTAGRAM CARD */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Tilt3DCard className="group flex h-full flex-col justify-between rounded-[2rem] border-2 border-ink bg-pistachio-300 p-7 shadow-ink transition-all hover:shadow-ink-lg sm:p-10">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-ink bg-ink text-raspberry shadow-ink-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <InstagramLogo weight="fill" className="h-9 w-9" />
                  </div>
                  <span className="rounded-full border border-ink bg-pistachio-100 px-3.5 py-1 font-jakarta text-xs font-bold text-ink uppercase">
                    Reels · Drops · DMs
                  </span>
                </div>

                <div>
                  <h2 className="font-space text-3xl font-bold text-ink sm:text-4xl">INSTAGRAM</h2>
                  <p className="mt-1 font-jakarta text-sm font-bold text-raspberry">
                    {siteConfig.instagramHandle}
                  </p>
                  <p className="mt-3 font-inter text-sm leading-relaxed text-ink/80 sm:text-base">
                    Watch our 3D printers, CO2 laser beams, and CNC spindles in action. Browse real
                    client builds and message us directly on Instagram to start your custom piece.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 rounded-2xl border-2 border-ink bg-pistachio-100 p-4 text-center">
                  <div>
                    <div className="font-bebas text-3xl text-ink">3D</div>
                    <div className="font-jakarta text-[11px] font-bold text-ink/70">Time-Lapses</div>
                  </div>
                  <div className="border-x border-ink/15">
                    <div className="font-bebas text-3xl text-raspberry">LASER</div>
                    <div className="font-jakarta text-[11px] font-bold text-ink/70">Daily Reels</div>
                  </div>
                  <div>
                    <div className="font-bebas text-3xl text-ink">GIFTS</div>
                    <div className="font-jakarta text-[11px] font-bold text-ink/70">Unboxings</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-2">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block"
                >
                  <MagneticButton className="flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-ink bg-ink px-6 py-4 font-jakarta text-base font-bold text-pistachio-100 shadow-ink transition-all hover:border-raspberry hover:bg-raspberry hover:text-pistachio-50">
                    <InstagramLogo weight="fill" className="h-5 w-5" />
                    <span>Message on Instagram</span>
                    <ArrowUpRight className="h-5 w-5" />
                  </MagneticButton>
                </a>
              </div>
            </Tilt3DCard>
          </motion.div>
        </section>

        {/* Studio Address & Contact Details */}
        <section className="grid gap-4 rounded-3xl border-2 border-ink bg-pistachio-100 p-6 shadow-ink-sm sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-raspberry" />
            <div>
              <div className="font-jakarta text-xs font-bold text-ink/60 uppercase">Gmail</div>
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-sora text-sm font-bold text-ink hover:text-raspberry"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-raspberry" />
            <div>
              <div className="font-jakarta text-xs font-bold text-ink/60 uppercase">
                Contact Number
              </div>
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                className="font-sora text-sm font-bold text-ink hover:text-raspberry"
              >
                {siteConfig.phone}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-raspberry" />
            <div>
              <div className="font-jakarta text-xs font-bold text-ink/60 uppercase">Address</div>
              <div className="font-inter text-xs font-semibold text-ink sm:text-sm">
                {siteConfig.address}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-raspberry" />
            <div>
              <div className="font-jakarta text-xs font-bold text-ink/60 uppercase">
                Studio Hours
              </div>
              <div className="font-inter text-xs font-semibold text-ink sm:text-sm">
                {siteConfig.workingHours}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

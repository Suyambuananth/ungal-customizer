import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ArrowUpRight, Sparkles } from 'lucide-react';
import { WhatsappLogo, InstagramLogo } from '@phosphor-icons/react';
import { BrandLogo } from './BrandLogo';
import { siteConfig } from '../data/siteConfig';
import { useStudio } from '../hooks/useStudioContext';
import { buildWhatsAppLink } from '../utils/formatters';

export function Footer() {
  const { openSettings } = useStudio();

  return (
    <footer className="relative mt-20 border-t-2 border-ink bg-pistachio-500/80 px-4 pt-14 pb-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px]">
        <div className="grid gap-10 rounded-3xl border-2 border-ink bg-pistachio-200 p-6 shadow-ink sm:p-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-3">
              <BrandLogo className="h-12 w-12" />
              <div>
                <div className="font-space text-xl font-bold tracking-tight text-ink">
                  UNGAL <span className="text-raspberry">CUSTOMIZER</span>
                </div>
                <div className="font-jakarta text-xs font-bold tracking-widest text-ink/70 uppercase">
                  Creative Manufacturing Studio
                </div>
              </div>
            </div>
            <p className="font-syne text-lg font-bold leading-snug text-ink">
              “{siteConfig.tagline}”
            </p>
            <p className="max-w-md font-inter text-sm leading-relaxed text-ink/80">
              Precision 3D Printing, vivid Sublimation, Plate Printing, CO2 Laser Cutting &
              Engraving, CNC Manufacturing, and bespoke Personalized Gifts built to your exact
              imagination.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={buildWhatsAppLink(
                  siteConfig.whatsappNumber,
                  'Hello UNGAL CUSTOMIZER! I want to discuss a custom creation.'
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-raspberry px-4 py-2 font-jakarta text-xs font-bold text-pistachio-50 shadow-ink-sm transition-transform hover:-translate-y-0.5"
              >
                <WhatsappLogo weight="fill" className="h-4 w-4" />
                WhatsApp Studio
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-pistachio-50 px-4 py-2 font-jakarta text-xs font-bold text-ink shadow-ink-sm transition-colors hover:bg-ink hover:text-pistachio-100"
              >
                <InstagramLogo weight="fill" className="h-4 w-4 text-raspberry" />
                {siteConfig.instagramHandle}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-3 lg:col-span-2">
            <h3 className="font-sora text-sm font-bold tracking-wider text-ink uppercase">
              Pages
            </h3>
            <ul className="space-y-2 font-jakarta text-sm font-semibold text-ink/85">
              <li>
                <Link to="/" className="hover:text-raspberry">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-raspberry">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-raspberry">
                  Services & Orders
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-raspberry">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-raspberry">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Settings Explorer */}
          <div className="space-y-3 lg:col-span-2">
            <h3 className="font-sora text-sm font-bold tracking-wider text-ink uppercase">
              Studio Hub
            </h3>
            <ul className="space-y-2 font-jakarta text-sm font-semibold text-ink/85">
              <li>
                <button
                  type="button"
                  onClick={() => openSettings('gallery')}
                  className="hover:text-raspberry"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openSettings('faq')}
                  className="hover:text-raspberry"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openSettings('reviews')}
                  className="hover:text-raspberry"
                >
                  Customer Reviews
                </button>
              </li>
              <li>
                <Link to="/products?category=3d-printing" className="hover:text-raspberry">
                  Design Upload
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="font-sora text-sm font-bold tracking-wider text-ink uppercase">
              Studio Contact
            </h3>
            <div className="space-y-2.5 font-inter text-xs leading-relaxed text-ink/85 sm:text-sm">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-start gap-2 hover:text-raspberry"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-raspberry" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                className="flex items-start gap-2 hover:text-raspberry"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-raspberry" />
                <span>{siteConfig.phone}</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-raspberry" />
                <span>{siteConfig.address}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-ink/25 bg-pistachio-100 px-3 py-1.5 font-jakarta text-[11px] font-bold text-ink">
                <Sparkles className="h-3.5 w-3.5 text-raspberry" />
                {siteConfig.workingHours}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center font-jakarta text-xs font-semibold text-ink/75 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {siteConfig.brandName}. Crafted with precision in Pistachio,
            Ink & Raspberry Pink.
          </span>
          <Link
            to="/services"
            className="inline-flex items-center gap-1 font-bold text-ink hover:text-raspberry"
          >
            Start a Custom Project <ArrowUpRight className="h-3.5 w-3.5 text-raspberry" />
          </Link>
        </div>
      </div>
    </footer>
  );
}

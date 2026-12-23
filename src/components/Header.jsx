import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingBag,
  Settings,
  Mail,
  MapPin,
  Phone,
  Menu,
  X,
  Sparkles,
  Image as ImageIcon,
  HelpCircle,
  Star,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { siteConfig } from '../data/siteConfig';
import { useStudio } from '../hooks/useStudioContext';
import { MagneticButton } from '../animations/MouseInteractions';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/services', label: 'Services & Orders' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const {
    cartCount,
    favourites,
    setIsCartOpen,
    setIsFavOpen,
    setIsSearchOpen,
    openSettings,
  } = useStudio();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsDropdownOpen, setSettingsDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setSettingsDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-2.5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px]">
        {/* Top Studio Info Strip (Boxed) */}
        <div className="hidden items-center justify-between rounded-t-2xl border-2 border-b-0 border-ink bg-pistachio-300/95 px-4 py-1.5 text-xs font-medium text-ink backdrop-blur-md lg:flex">
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-1.5 transition-colors hover:text-raspberry"
            >
              <Mail className="h-3.5 w-3.5 text-raspberry" />
              <span className="font-jakarta">{siteConfig.email}</span>
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-raspberry" />
              <span className="font-jakarta">{siteConfig.address}</span>
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-1.5 font-jakarta font-semibold transition-colors hover:text-raspberry"
            >
              <Phone className="h-3.5 w-3.5 text-raspberry" />
              <span>{siteConfig.phone}</span>
            </a>
            <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-0.5 font-jakarta text-[10px] font-bold tracking-wider text-pistachio-100 uppercase">
              <Sparkles className="h-3 w-3 text-raspberry" />
              Creative Manufacturing Studio
            </span>
          </div>
        </div>

        {/* Main Boxed Sticky Header */}
        <div
          className={`flex items-center justify-between gap-3 rounded-2xl border-2 border-ink px-3.5 py-2.5 transition-all duration-300 sm:px-5 lg:rounded-t-none ${
            scrolled
              ? 'bg-pistachio-100/95 shadow-ink backdrop-blur-lg'
              : 'bg-pistachio-200/90 shadow-ink-sm backdrop-blur-md'
          }`}
        >
          {/* Logo + Brand Name */}
          <Link
            to="/"
            className="group flex items-center gap-2.5 sm:gap-3"
            data-cursor="HOME"
          >
            <BrandLogo className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105" />
            <div className="leading-tight">
              <span className="block font-space text-base font-bold tracking-tight text-ink sm:text-lg">
                UNGAL <span className="text-raspberry">CUSTOMIZER</span>
              </span>
              <span className="hidden font-jakarta text-[10px] font-semibold tracking-[0.16em] text-ink/70 uppercase sm:block">
                Dream · Design · Create
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative rounded-xl px-3.5 py-2 font-jakarta text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'text-pistachio-50'
                      : 'text-ink hover:bg-pistachio-300/80 hover:text-raspberry'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 -z-10 rounded-xl bg-raspberry shadow-ink-sm"
                      />
                    )}
                    {item.label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Search Button / Quick Bar */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="group flex items-center gap-2 rounded-xl border-2 border-ink bg-pistachio-50/90 px-2.5 py-2 font-jakarta text-xs font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-raspberry hover:bg-pistachio-50 hover:shadow-ink-sm sm:px-3"
              aria-label="Open Product & Service Search"
              data-cursor="SEARCH"
            >
              <Search className="h-4 w-4 text-ink transition-colors group-hover:text-raspberry" />
              <span className="hidden md:inline">Search studio...</span>
            </button>

            {/* Favourites */}
            <MagneticButton
              onClick={() => setIsFavOpen(true)}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-pistachio-100 text-ink transition-all hover:border-raspberry hover:bg-raspberry hover:text-pistachio-50"
              aria-label="Open Favourites"
            >
              <Heart className="h-4 w-4 transition-transform group-hover:scale-110" />
              {favourites.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full border border-ink bg-raspberry px-1 font-jakarta text-[10px] font-bold text-pistachio-50">
                  {favourites.length}
                </span>
              )}
            </MagneticButton>

            {/* Shopping Cart */}
            <MagneticButton
              onClick={() => setIsCartOpen(true)}
              className="relative flex h-10 items-center gap-1.5 rounded-xl border-2 border-ink bg-ink px-3 text-pistachio-100 transition-all hover:border-raspberry hover:bg-raspberry hover:text-pistachio-50"
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden font-jakarta text-xs font-bold sm:inline">Cart</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-raspberry px-1 font-jakarta text-[10px] font-bold text-pistachio-50">
                {cartCount}
              </span>
            </MagneticButton>

            {/* Settings Menu Trigger (with animated dropdown + full drawer) */}
            <div className="relative">
              <MagneticButton
                onClick={() => setSettingsDropdownOpen((o) => !o)}
                className="flex h-10 items-center gap-1.5 rounded-xl border-2 border-ink bg-pistachio-300 px-2.5 text-ink transition-all hover:border-raspberry hover:bg-pistachio-50 sm:px-3"
                aria-label="Open Settings Menu"
              >
                <Settings
                  className={`h-4 w-4 text-raspberry transition-transform duration-500 ${
                    settingsDropdownOpen ? 'rotate-90' : ''
                  }`}
                />
                <span className="hidden font-jakarta text-xs font-bold sm:inline">Settings</span>
              </MagneticButton>

              <AnimatePresence>
                {settingsDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 mt-2.5 w-64 overflow-hidden rounded-2xl border-2 border-ink bg-pistachio-100 p-2 shadow-ink"
                  >
                    <div className="mb-1.5 px-2.5 py-1 font-jakarta text-[11px] font-bold tracking-wider text-ink/60 uppercase">
                      Studio Explorer
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSettingsDropdownOpen(false);
                        openSettings('gallery');
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left font-jakarta text-sm font-semibold text-ink transition-colors hover:bg-pistachio-300 hover:text-raspberry"
                    >
                      <ImageIcon className="h-4 w-4 text-raspberry" />
                      <div>
                        <div>Gallery</div>
                        <div className="text-[11px] font-normal text-ink/70">
                          3D, Sublimation, CNC & Laser
                        </div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSettingsDropdownOpen(false);
                        openSettings('faq');
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left font-jakarta text-sm font-semibold text-ink transition-colors hover:bg-pistachio-300 hover:text-raspberry"
                    >
                      <HelpCircle className="h-4 w-4 text-raspberry" />
                      <div>
                        <div>FAQ</div>
                        <div className="text-[11px] font-normal text-ink/70">
                          Orders, Files, Delivery & Pay
                        </div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSettingsDropdownOpen(false);
                        openSettings('reviews');
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left font-jakarta text-sm font-semibold text-ink transition-colors hover:bg-pistachio-300 hover:text-raspberry"
                    >
                      <Star className="h-4 w-4 text-raspberry" />
                      <div>
                        <div>Customer Reviews</div>
                        <div className="text-[11px] font-normal text-ink/70">
                          Verified ratings & feedback
                        </div>
                      </div>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Nav Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-pistachio-200 text-ink xl:hidden"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-2 overflow-hidden rounded-2xl border-2 border-ink bg-pistachio-100 shadow-ink xl:hidden"
            >
              <div className="space-y-1 p-3">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-2.5 font-jakarta text-sm font-bold transition-colors ${
                        isActive
                          ? 'bg-raspberry text-pistachio-50'
                          : 'text-ink hover:bg-pistachio-300'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <div className="mt-3 grid grid-cols-3 gap-2 border-t border-ink/15 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openSettings('gallery');
                    }}
                    className="rounded-xl border border-ink/30 bg-pistachio-200 px-2 py-2 font-jakarta text-xs font-bold text-ink"
                  >
                    Gallery
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openSettings('faq');
                    }}
                    className="rounded-xl border border-ink/30 bg-pistachio-200 px-2 py-2 font-jakarta text-xs font-bold text-ink"
                  >
                    FAQ
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openSettings('reviews');
                    }}
                    className="rounded-xl border border-ink/30 bg-pistachio-200 px-2 py-2 font-jakarta text-xs font-bold text-ink"
                  >
                    Reviews
                  </button>
                </div>
                <div className="mt-3 space-y-1.5 rounded-xl bg-pistachio-200/80 p-3 text-xs text-ink">
                  <div className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-raspberry" />
                    <span>{siteConfig.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-raspberry" />
                    <span>{siteConfig.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-raspberry" />
                    <span>{siteConfig.address}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

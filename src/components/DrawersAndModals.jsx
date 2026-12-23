import { useState, Suspense, lazy } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Search,
  ShoppingBag,
  Heart,
  Plus,
  Minus,
  Trash2,
  Upload,
  Box,
  ZoomIn,
  Star,
  ChevronDown,
  ArrowUpRight,
  CheckCircle2,
  Sliders,
  Sparkles,
  FileCode,
} from 'lucide-react';
import { useStudio } from '../hooks/useStudioContext';
import { PRODUCTS } from '../data/productsData';
import { SERVICES } from '../data/servicesData';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/galleryData';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../data/faqAndReviewsData';
import { siteConfig } from '../data/siteConfig';
import { formatPrice, buildWhatsAppLink } from '../utils/formatters';

const InteractiveProduct3D = lazy(() => import('./three/InteractiveProduct3D'));

export function GlobalToast() {
  const { toast } = useStudio();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          className="fixed bottom-5 right-5 z-[110] flex items-center gap-2.5 rounded-2xl border-2 border-ink bg-ink px-4 py-3 font-jakarta text-xs font-bold text-pistachio-100 shadow-raspberry sm:text-sm"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-raspberry" />
          <span>{toast}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen, setPreviewProduct } = useStudio();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const q = query.trim().toLowerCase();
  const matchedProducts = PRODUCTS.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.subcategory.toLowerCase().includes(q)
  ).slice(0, 6);

  const matchedServices = SERVICES.filter(
    (s) => !q || s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
  ).slice(0, 3);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-ink/55 p-4 pt-20 backdrop-blur-sm"
          onClick={() => setIsSearchOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border-2 border-ink bg-pistachio-100 shadow-ink-lg"
          >
            <div className="flex items-center gap-3 border-b-2 border-ink bg-pistachio-200 px-5 py-4">
              <Search className="h-5 w-5 text-raspberry" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 3D printing, sublimation mugs, MDR boxes, CNC..."
                className="w-full bg-transparent font-jakarta text-sm font-semibold text-ink placeholder:text-ink/50 focus:outline-none sm:text-base"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="rounded-xl border border-ink p-1.5 text-ink hover:bg-raspberry hover:text-pistachio-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[65vh] space-y-5 overflow-y-auto p-5">
              <div>
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="font-jakarta text-xs font-bold tracking-wider text-ink/65 uppercase">
                    Products ({matchedProducts.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSearchOpen(false);
                      navigate('/products');
                    }}
                    className="font-jakarta text-xs font-bold text-raspberry hover:underline"
                  >
                    View all products →
                  </button>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {matchedProducts.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setIsSearchOpen(false);
                        setPreviewProduct(p);
                      }}
                      className="flex items-center gap-3 rounded-2xl border-2 border-ink/20 bg-pistachio-50/70 p-2.5 text-left transition-all hover:border-raspberry hover:bg-pistachio-200"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-12 w-12 rounded-xl border border-ink/20 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-sora text-sm font-bold text-ink">{p.name}</div>
                        <div className="font-jakarta text-xs text-raspberry font-semibold">
                          {p.categoryLabel} · {formatPrice(p.price)}
                        </div>
                      </div>
                    </button>
                  ))}
                  {matchedProducts.length === 0 && (
                    <p className="font-inter text-sm text-ink/65">No matching products found.</p>
                  )}
                </div>
              </div>

              {matchedServices.length > 0 && (
                <div>
                  <span className="mb-2.5 block font-jakarta text-xs font-bold tracking-wider text-ink/65 uppercase">
                    Manufacturing Services
                  </span>
                  <div className="space-y-2">
                    {matchedServices.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setIsSearchOpen(false);
                          navigate('/services');
                        }}
                        className="flex w-full items-center justify-between rounded-2xl border border-ink/20 bg-pistachio-200/60 px-4 py-2.5 text-left transition-colors hover:border-raspberry"
                      >
                        <div>
                          <div className="font-sora text-sm font-bold text-ink">{s.title}</div>
                          <div className="font-inter text-xs text-ink/70">{s.subtitle}</div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-raspberry" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CartDrawer() {
  const {
    cart,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    showToast,
  } = useStudio();
  const navigate = useNavigate();

  const whatsappSummary = cart
    .map(
      (item, i) =>
        `${i + 1}. ${item.name} (${item.selectedMaterial}) × ${item.quantity}${
          item.customText ? ` | Text: "${item.customText}"` : ''
        }${item.uploadedFileName ? ` | File: ${item.uploadedFileName}` : ''}`
    )
    .join('\n');

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex justify-end bg-ink/50 backdrop-blur-sm"
          onClick={() => setIsCartOpen(false)}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l-2 border-ink bg-pistachio-100 shadow-ink-lg"
          >
            <div className="flex items-center justify-between border-b-2 border-ink bg-pistachio-200 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-raspberry" />
                <h2 className="font-space text-lg font-bold text-ink">Studio Cart</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="rounded-xl border border-ink p-1.5 text-ink hover:bg-raspberry hover:text-pistachio-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="mb-3 h-12 w-12 text-ink/35" />
                  <p className="font-sora text-base font-bold text-ink">Your cart is empty</p>
                  <p className="mt-1 font-inter text-xs text-ink/70">
                    Explore custom 3D prints, sublimation gifts, and laser creations.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/products');
                    }}
                    className="mt-5 rounded-xl border-2 border-ink bg-raspberry px-5 py-2.5 font-jakarta text-xs font-bold text-pistachio-50 shadow-ink-sm"
                  >
                    Browse Products
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-3 rounded-2xl border-2 border-ink bg-pistachio-50/90 p-3 shadow-ink-sm"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 shrink-0 rounded-xl border border-ink/20 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="truncate font-sora text-sm font-bold text-ink">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="text-ink/50 hover:text-raspberry"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="font-jakarta text-[11px] font-semibold text-raspberry">
                        {item.selectedMaterial}
                      </p>
                      {item.customText && (
                        <p className="mt-0.5 truncate font-inter text-[11px] text-ink/75">
                          Note: “{item.customText}”
                        </p>
                      )}
                      {item.uploadedFileName && (
                        <p className="mt-0.5 truncate font-jakarta text-[11px] font-semibold text-ink/80">
                          File: {item.uploadedFileName}
                        </p>
                      )}

                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="font-space text-sm font-bold text-ink">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                        <div className="flex items-center gap-1.5 rounded-xl border border-ink bg-pistachio-200 px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, -1)}
                            className="p-1 text-ink hover:text-raspberry"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[18px] text-center font-jakarta text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, 1)}
                            className="p-1 text-ink hover:text-raspberry"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="space-y-3 border-t-2 border-ink bg-pistachio-200 p-5">
                <div className="flex items-center justify-between">
                  <span className="font-jakarta text-sm font-semibold text-ink/80">
                    Estimated Subtotal
                  </span>
                  <span className="font-space text-xl font-bold text-ink">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={buildWhatsAppLink(
                      siteConfig.whatsappNumber,
                      `Hello UNGAL CUSTOMIZER! I'd like to confirm this studio order:\n${whatsappSummary}\nEstimated Total: ${formatPrice(
                        cartSubtotal
                      )}`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border-2 border-ink bg-raspberry px-3 py-2.5 font-jakarta text-xs font-bold text-pistachio-50 shadow-ink-sm transition-transform hover:-translate-y-0.5"
                  >
                    Order via WhatsApp
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/services');
                      showToast('Continue your custom order specs in Services & Orders');
                    }}
                    className="rounded-xl border-2 border-ink bg-ink px-3 py-2.5 font-jakarta text-xs font-bold text-pistachio-100 transition-colors hover:bg-pistachio-50 hover:text-ink"
                  >
                    Studio Checkout
                  </button>
                </div>
                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full text-center font-jakarta text-[11px] font-semibold text-ink/60 hover:text-raspberry"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function FavouritesDrawer() {
  const {
    favourites,
    toggleFavourite,
    isFavOpen,
    setIsFavOpen,
    addToCart,
    setPreviewProduct,
  } = useStudio();

  const favProducts = PRODUCTS.filter((p) => favourites.includes(p.id));

  return (
    <AnimatePresence>
      {isFavOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex justify-end bg-ink/50 backdrop-blur-sm"
          onClick={() => setIsFavOpen(false)}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l-2 border-ink bg-pistachio-100 shadow-ink-lg"
          >
            <div className="flex items-center justify-between border-b-2 border-ink bg-pistachio-200 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Heart className="h-5 w-5 fill-raspberry text-raspberry" />
                <h2 className="font-space text-lg font-bold text-ink">Saved Favourites</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsFavOpen(false)}
                className="rounded-xl border border-ink p-1.5 text-ink hover:bg-raspberry hover:text-pistachio-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {favProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <Heart className="mb-3 h-12 w-12 text-ink/30" />
                  <p className="font-sora text-base font-bold text-ink">No favourites yet</p>
                  <p className="mt-1 font-inter text-xs text-ink/70">
                    Tap the heart icon on any creation to save it here.
                  </p>
                </div>
              ) : (
                favProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex gap-3 rounded-2xl border-2 border-ink bg-pistachio-50/90 p-3 shadow-ink-sm"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-20 w-20 shrink-0 rounded-xl border border-ink/20 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-sora text-sm font-bold text-ink">{p.name}</h3>
                      <p className="font-jakarta text-xs font-semibold text-raspberry">
                        {p.categoryLabel} · {formatPrice(p.price)}
                      </p>
                      <div className="mt-3 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => addToCart(p)}
                          className="rounded-lg border border-ink bg-ink px-2.5 py-1 font-jakarta text-[11px] font-bold text-pistachio-100 hover:bg-raspberry"
                        >
                          Add to Cart
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIsFavOpen(false);
                            setPreviewProduct(p);
                          }}
                          className="rounded-lg border border-ink bg-pistachio-200 px-2.5 py-1 font-jakarta text-[11px] font-bold text-ink"
                        >
                          Preview
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleFavourite(p.id, p.name)}
                          className="ml-auto text-xs font-bold text-ink/60 hover:text-raspberry"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SettingsPanel() {
  const {
    settingsState,
    setSettingsState,
    closeSettings,
    reviews,
    addReview,
    cursorEnabled,
    setCursorEnabled,
  } = useStudio();

  const [galleryCat, setGalleryCat] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);
  const [faqCat, setFaqCat] = useState(FAQ_CATEGORIES[0]);
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id);

  const [reviewForm, setReviewForm] = useState({
    name: '',
    role: '',
    product: '',
    rating: 5,
    comment: '',
  });

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewForm.name.trim() || !reviewForm.comment.trim()) return;
    addReview({
      name: reviewForm.name.trim(),
      role: reviewForm.role.trim() || 'Verified Studio Client',
      product: reviewForm.product.trim() || 'Custom Studio Order',
      rating: Number(reviewForm.rating),
      comment: reviewForm.comment.trim(),
    });
    setReviewForm({ name: '', role: '', product: '', rating: 5, comment: '' });
  };

  const filteredGallery =
    galleryCat === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === galleryCat);

  const filteredFaqs = FAQ_ITEMS.filter((f) => f.category === faqCat);

  return (
    <AnimatePresence>
      {settingsState.open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex justify-end bg-ink/55 backdrop-blur-sm"
          onClick={closeSettings}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-2xl flex-col border-l-2 border-ink bg-pistachio-100 shadow-ink-lg"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink bg-pistachio-200 px-5 py-4">
              <div>
                <span className="font-jakarta text-[10px] font-bold tracking-[0.18em] text-raspberry uppercase">
                  Studio Settings & Hub
                </span>
                <h2 className="font-space text-xl font-bold text-ink">
                  Gallery · FAQ · Customer Reviews
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCursorEnabled((c) => !c)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border-2 border-ink px-3 py-1.5 font-jakarta text-xs font-bold transition-colors ${
                    cursorEnabled
                      ? 'bg-ink text-pistachio-100'
                      : 'bg-pistachio-50 text-ink'
                  }`}
                >
                  <Sliders className="h-3.5 w-3.5 text-raspberry" />
                  Cursor: {cursorEnabled ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  onClick={closeSettings}
                  className="rounded-xl border-2 border-ink bg-pistachio-50 p-1.5 text-ink hover:bg-raspberry hover:text-pistachio-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b-2 border-ink bg-pistachio-300/70 px-5 py-2.5">
              {[
                { id: 'gallery', label: 'Gallery' },
                { id: 'faq', label: 'FAQ' },
                { id: 'reviews', label: 'Customer Reviews' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSettingsState({ open: true, tab: tab.id })}
                  className={`rounded-xl border-2 px-4 py-1.5 font-jakarta text-xs font-bold transition-all sm:text-sm ${
                    settingsState.tab === tab.id
                      ? 'border-ink bg-raspberry text-pistachio-50 shadow-ink-sm'
                      : 'border-transparent bg-pistachio-100 text-ink hover:border-ink/30'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5">
              {settingsState.tab === 'gallery' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {GALLERY_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setGalleryCat(cat)}
                        className={`rounded-full border px-3 py-1 font-jakarta text-xs font-bold transition-colors ${
                          galleryCat === cat
                            ? 'border-ink bg-ink text-pistachio-100'
                            : 'border-ink/30 bg-pistachio-50 text-ink hover:border-raspberry'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {filteredGallery.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setLightboxItem(item)}
                        className="group overflow-hidden rounded-2xl border-2 border-ink bg-pistachio-50 text-left shadow-ink-sm transition-transform hover:-translate-y-1"
                      >
                        <div className="aspect-[4/3] overflow-hidden border-b-2 border-ink">
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-3">
                          <span className="font-jakarta text-[10px] font-bold tracking-wider text-raspberry uppercase">
                            {item.category}
                          </span>
                          <h3 className="font-sora text-sm font-bold text-ink">{item.title}</h3>
                          <p className="font-inter text-xs text-ink/70">{item.process}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {settingsState.tab === 'faq' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {FAQ_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setFaqCat(cat);
                          const first = FAQ_ITEMS.find((f) => f.category === cat);
                          if (first) setOpenFaqId(first.id);
                        }}
                        className={`rounded-full border px-3 py-1.5 font-jakarta text-xs font-bold transition-colors ${
                          faqCat === cat
                            ? 'border-ink bg-raspberry text-pistachio-50'
                            : 'border-ink/30 bg-pistachio-50 text-ink hover:border-ink'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    {filteredFaqs.map((faq) => {
                      const open = openFaqId === faq.id;
                      return (
                        <div
                          key={faq.id}
                          className="overflow-hidden rounded-2xl border-2 border-ink bg-pistachio-50/90"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaqId(open ? null : faq.id)}
                            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left font-sora text-sm font-bold text-ink"
                          >
                            <span>{faq.question}</span>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-raspberry transition-transform ${
                                open ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          <AnimatePresence>
                            {open && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="border-t border-ink/15 px-4 py-3 font-inter text-xs leading-relaxed text-ink/80 sm:text-sm"
                              >
                                {faq.answer}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {settingsState.tab === 'reviews' && (
                <div className="space-y-6">
                  <div className="grid gap-3">
                    {reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="rounded-2xl border-2 border-ink bg-pistachio-50/90 p-4 shadow-ink-sm"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-sora text-sm font-bold text-ink">{rev.name}</h3>
                            <p className="font-jakarta text-[11px] font-medium text-ink/65">
                              {rev.role} · {rev.date}
                            </p>
                          </div>
                          <div className="flex items-center gap-0.5 text-raspberry">
                            {Array.from({ length: rev.rating }).map((_, idx) => (
                              <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                            ))}
                          </div>
                        </div>
                        <p className="mt-2 font-inter text-xs leading-relaxed text-ink/85 sm:text-sm">
                          “{rev.comment}”
                        </p>
                        <span className="mt-2 inline-block rounded-full bg-pistachio-200 px-2.5 py-0.5 font-jakarta text-[10px] font-bold text-ink">
                          {rev.product}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Local Review Form */}
                  <form
                    onSubmit={handleReviewSubmit}
                    className="space-y-3 rounded-2xl border-2 border-ink bg-pistachio-200 p-4"
                  >
                    <h4 className="font-sora text-sm font-bold text-ink">
                      Leave Studio Feedback
                    </h4>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={reviewForm.name}
                        onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                        className="rounded-xl border border-ink bg-pistachio-50 px-3 py-2 font-inter text-xs text-ink focus:border-raspberry focus:outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Product / Service"
                        value={reviewForm.product}
                        onChange={(e) => setReviewForm({ ...reviewForm, product: e.target.value })}
                        className="rounded-xl border border-ink bg-pistachio-50 px-3 py-2 font-inter text-xs text-ink focus:border-raspberry focus:outline-none"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-jakarta text-xs font-bold text-ink">Star Rating:</span>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setReviewForm({ ...reviewForm, rating: n })}
                          className="text-raspberry"
                        >
                          <Star
                            className={`h-4 w-4 ${n <= reviewForm.rating ? 'fill-current' : 'opacity-35'}`}
                          />
                        </button>
                      ))}
                    </div>
                    <textarea
                      required
                      rows={2}
                      placeholder="Share your experience with UNGAL CUSTOMIZER..."
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                      className="w-full rounded-xl border border-ink bg-pistachio-50 px-3 py-2 font-inter text-xs text-ink focus:border-raspberry focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-xl border-2 border-ink bg-raspberry px-4 py-2 font-jakarta text-xs font-bold text-pistachio-50 shadow-ink-sm"
                    >
                      Publish Review
                    </button>
                  </form>
                </div>
              )}
            </div>
          </motion.aside>

          {/* Lightbox inside Gallery */}
          {lightboxItem && (
            <div
              onClick={() => setLightboxItem(null)}
              className="fixed inset-0 z-[105] flex items-center justify-center bg-ink/80 p-4"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="max-w-xl overflow-hidden rounded-3xl border-2 border-pistachio bg-pistachio-100 shadow-ink-lg"
              >
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="max-h-[65vh] w-full object-cover"
                />
                <div className="flex items-center justify-between p-4">
                  <div>
                    <div className="font-jakarta text-xs font-bold text-raspberry uppercase">
                      {lightboxItem.category}
                    </div>
                    <div className="font-space text-lg font-bold text-ink">{lightboxItem.title}</div>
                    <div className="font-inter text-xs text-ink/75">{lightboxItem.process}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(null)}
                    className="rounded-xl border-2 border-ink bg-ink px-3 py-1.5 font-jakarta text-xs font-bold text-pistachio-100"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ProductPreviewModal() {
  const { previewProduct, setPreviewProduct, addToCart, toggleFavourite, favourites } = useStudio();
  const [viewMode, setViewMode] = useState('photo'); // 'photo' | '3d'
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [customText, setCustomText] = useState('');
  const [uploadInfo, setUploadInfo] = useState(null);

  if (!previewProduct) return null;

  const activeMaterial = selectedMaterial || previewProduct.materials?.[0] || 'Standard';
  const isFav = favourites.includes(previewProduct.id);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const isImage = file.type.startsWith('image/');
    if (isImage) {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadInfo({ name: file.name, size: file.size, previewUrl: reader.result, isImage: true });
      };
      reader.readAsDataURL(file);
    } else {
      setUploadInfo({ name: file.name, size: file.size, previewUrl: null, isImage: false });
    }
  };

  const handleImageMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 p-3 backdrop-blur-sm sm:p-6"
        onClick={() => setPreviewProduct(null)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          onClick={(e) => e.stopPropagation()}
          className="grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-2 border-ink bg-pistachio-100 shadow-ink-lg md:grid-cols-2"
        >
          {/* Left Visual / 3D / Zoom Stage */}
          <div className="flex flex-col border-b-2 border-ink bg-pistachio-200 p-4 md:border-r-2 md:border-b-0 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="inline-flex rounded-xl border-2 border-ink bg-pistachio-100 p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('photo')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-jakarta text-xs font-bold transition-colors ${
                    viewMode === 'photo'
                      ? 'bg-ink text-pistachio-100'
                      : 'text-ink hover:text-raspberry'
                  }`}
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                  Zoom Photo
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-jakarta text-xs font-bold transition-colors ${
                    viewMode === '3d'
                      ? 'bg-raspberry text-pistachio-50'
                      : 'text-ink hover:text-raspberry'
                  }`}
                >
                  <Box className="h-3.5 w-3.5" />
                  360° 3D View
                </button>
              </div>
              {viewMode === 'photo' && (
                <button
                  type="button"
                  onClick={() => setZoomActive((z) => !z)}
                  className={`rounded-xl border border-ink px-2.5 py-1 font-jakarta text-[11px] font-bold ${
                    zoomActive ? 'bg-raspberry text-pistachio-50' : 'bg-pistachio-50 text-ink'
                  }`}
                >
                  {zoomActive ? '2.2× Zoom ON' : 'Hover / Click Zoom'}
                </button>
              )}
            </div>

            <div className="relative flex-1 overflow-hidden rounded-2xl border-2 border-ink bg-pistachio-300">
              {viewMode === 'photo' ? (
                <div
                  onMouseEnter={() => setZoomActive(true)}
                  onMouseLeave={() => setZoomActive(false)}
                  onMouseMove={handleImageMouseMove}
                  className="relative h-72 w-full cursor-zoom-in overflow-hidden sm:h-96"
                >
                  <img
                    src={previewProduct.image}
                    alt={previewProduct.name}
                    className="h-full w-full object-cover transition-transform duration-200"
                    style={{
                      transform: zoomActive ? 'scale(2.15)' : 'scale(1)',
                      transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                    }}
                  />
                </div>
              ) : (
                <Suspense
                  fallback={
                    <div className="flex h-72 items-center justify-center font-jakarta text-xs font-bold text-ink sm:h-96">
                      Loading 360° 3D Engine...
                    </div>
                  }
                >
                  <InteractiveProduct3D
                    modelType={previewProduct.modelType}
                    className="h-72 w-full sm:h-96"
                  />
                </Suspense>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink/75">
              <span className="font-jakarta font-semibold">
                Dimensions: {previewProduct.dimensions}
              </span>
              <span className="font-jakarta font-semibold text-raspberry">
                Lead Time: {previewProduct.leadTime}
              </span>
            </div>
          </div>

          {/* Right Product Details & Customizer */}
          <div className="flex flex-col justify-between p-5 sm:p-6">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-ink bg-pistachio-300 px-2.5 py-0.5 font-jakarta text-[10px] font-bold text-ink uppercase">
                    <Sparkles className="h-3 w-3 text-raspberry" />
                    {previewProduct.categoryLabel} · {previewProduct.subcategory}
                  </span>
                  <h2 className="mt-2 font-space text-2xl font-bold text-ink">
                    {previewProduct.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewProduct(null)}
                  className="rounded-xl border-2 border-ink bg-pistachio-50 p-1.5 text-ink hover:bg-raspberry hover:text-pistachio-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="font-space text-3xl font-bold text-ink">
                  {formatPrice(previewProduct.price)}
                </span>
                {previewProduct.originalPrice && (
                  <span className="font-inter text-sm text-ink/50 line-through">
                    {formatPrice(previewProduct.originalPrice)}
                  </span>
                )}
              </div>

              <p className="font-inter text-sm leading-relaxed text-ink/80">
                {previewProduct.description}
              </p>

              {/* Material Selector */}
              <div>
                <label className="mb-1.5 block font-jakarta text-xs font-bold tracking-wider text-ink uppercase">
                  Select Material / Finish
                </label>
                <div className="flex flex-wrap gap-2">
                  {(previewProduct.materials || ['Standard']).map((mat) => (
                    <button
                      key={mat}
                      type="button"
                      onClick={() => setSelectedMaterial(mat)}
                      className={`rounded-xl border-2 px-3 py-1.5 font-jakarta text-xs font-bold transition-all ${
                        activeMaterial === mat
                          ? 'border-ink bg-raspberry text-pistachio-50 shadow-ink-sm'
                          : 'border-ink/30 bg-pistachio-50 text-ink hover:border-ink'
                      }`}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Personalization Text */}
              <div>
                <label className="mb-1.5 block font-jakarta text-xs font-bold tracking-wider text-ink uppercase">
                  Custom Name / Engraving / Note
                </label>
                <input
                  type="text"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="e.g. Engraved initials, dimensions, or color note..."
                  className="w-full rounded-xl border-2 border-ink bg-pistachio-50 px-3.5 py-2 font-inter text-xs text-ink placeholder:text-ink/45 focus:border-raspberry focus:outline-none sm:text-sm"
                />
              </div>

              {/* Design Upload & Preview */}
              {previewProduct.supportsUpload && (
                <div>
                  <label className="mb-1.5 block font-jakarta text-xs font-bold tracking-wider text-ink uppercase">
                    Upload Your Design (PNG, SVG, STL, OBJ, PDF)
                  </label>
                  <label className="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-dashed border-ink/50 bg-pistachio-200/70 p-3 transition-colors hover:border-raspberry hover:bg-pistachio-200">
                    <Upload className="h-5 w-5 shrink-0 text-raspberry" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-jakarta text-xs font-bold text-ink">
                        {uploadInfo ? uploadInfo.name : 'Click to attach artwork or 3D mesh'}
                      </div>
                      <div className="font-inter text-[11px] text-ink/65">
                        Instant preview attached to your cart item
                      </div>
                    </div>
                    <input
                      type="file"
                      accept=".png,.jpg,.jpeg,.svg,.pdf,.stl,.obj,.3mf,.dxf"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>

                  {uploadInfo && (
                    <div className="mt-2 flex items-center gap-3 rounded-xl border border-ink bg-pistachio-50 p-2">
                      {uploadInfo.isImage && uploadInfo.previewUrl ? (
                        <img
                          src={uploadInfo.previewUrl}
                          alt="Uploaded preview"
                          className="h-12 w-12 rounded-lg border border-ink/20 object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-ink text-raspberry">
                          <FileCode className="h-5 w-5" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-jakarta text-xs font-bold text-ink">
                          {uploadInfo.name}
                        </div>
                        <div className="font-inter text-[11px] text-ink/65">
                          {(uploadInfo.size / 1024).toFixed(1)} KB · Ready for studio proof
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer CTAs */}
            <div className="mt-6 flex items-center gap-3 border-t-2 border-ink/15 pt-4">
              <button
                type="button"
                onClick={() => toggleFavourite(previewProduct.id, previewProduct.name)}
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink transition-colors ${
                  isFav
                    ? 'bg-raspberry text-pistachio-50'
                    : 'bg-pistachio-50 text-ink hover:bg-raspberry hover:text-pistachio-50'
                }`}
                aria-label="Toggle Favourite"
              >
                <Heart className={`h-5 w-5 ${isFav ? 'fill-current' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart(previewProduct, {
                    selectedMaterial: activeMaterial,
                    customText,
                    uploadedFileName: uploadInfo?.name || '',
                  });
                  setPreviewProduct(null);
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-ink bg-ink px-5 py-3 font-jakarta text-sm font-bold text-pistachio-100 shadow-ink-sm transition-all hover:-translate-y-0.5 hover:border-raspberry hover:bg-raspberry hover:text-pistachio-50"
              >
                <ShoppingBag className="h-4 w-4" />
                Add Customized Item to Cart
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

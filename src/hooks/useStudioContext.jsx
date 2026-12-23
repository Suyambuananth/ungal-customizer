import { createContext, useContext, useState, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { INITIAL_REVIEWS } from '../data/faqAndReviewsData';

const StudioContext = createContext(null);

export function StudioProvider({ children }) {
  const [cart, setCart] = useLocalStorage('ungal_cart_v1', []);
  const [favourites, setFavourites] = useLocalStorage('ungal_favs_v1', ['uc-3d-01', 'uc-las-03']);
  const [reviews, setReviews] = useLocalStorage('ungal_reviews_v1', INITIAL_REVIEWS);
  const [enquiries, setEnquiries] = useLocalStorage('ungal_enquiries_v1', []);

  // Drawers & Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavOpen, setIsFavOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [settingsState, setSettingsState] = useState({ open: false, tab: 'gallery' });
  const [previewProduct, setPreviewProduct] = useState(null);

  // Visual / Motion preferences
  const [cursorEnabled, setCursorEnabled] = useLocalStorage('ungal_cursor_v1', true);
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__ungalToastTimer);
    window.__ungalToastTimer = window.setTimeout(() => setToast(null), 2800);
  };

  const addToCart = (product, options = {}) => {
    const {
      quantity = 1,
      selectedMaterial = product.materials?.[0] || 'Standard',
      customText = '',
      uploadedFileName = '',
    } = options;

    const itemKey = `${product.id}__${selectedMaterial}__${customText}__${uploadedFileName}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.key === itemKey ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key: itemKey,
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          categoryLabel: product.categoryLabel,
          selectedMaterial,
          customText,
          uploadedFileName,
          quantity,
        },
      ];
    });
    showToast(`Added "${product.name}" to your studio cart`);
  };

  const updateCartQuantity = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setCart([]);

  const toggleFavourite = (productId, productName = 'Item') => {
    setFavourites((prev) => {
      const exists = prev.includes(productId);
      showToast(
        exists ? `Removed "${productName}" from favourites` : `Saved "${productName}" to favourites`
      );
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const addReview = (review) => {
    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        date: 'Just now',
        ...review,
      },
      ...prev,
    ]);
    showToast('Thank you! Your review has been published.');
  };

  const addEnquiry = (enquiry) => {
    const newEntry = {
      id: `UC-${String(Math.floor(10000 + Math.random() * 90000))}`,
      createdAt: new Date().toLocaleString(),
      status: 'Studio Proof Pending',
      ...enquiry,
    };
    setEnquiries((prev) => [newEntry, ...prev]);
    showToast(`Enquiry ${newEntry.id} logged in studio queue`);
    return newEntry;
  };

  const openSettings = (tab = 'gallery') => setSettingsState({ open: true, tab });
  const closeSettings = () => setSettingsState((s) => ({ ...s, open: false }));

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const value = {
    cart,
    cartCount,
    cartSubtotal,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    favourites,
    toggleFavourite,
    reviews,
    addReview,
    enquiries,
    addEnquiry,
    isCartOpen,
    setIsCartOpen,
    isFavOpen,
    setIsFavOpen,
    isSearchOpen,
    setIsSearchOpen,
    settingsState,
    setSettingsState,
    openSettings,
    closeSettings,
    previewProduct,
    setPreviewProduct,
    cursorEnabled,
    setCursorEnabled,
    toast,
    showToast,
  };

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>;
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) throw new Error('useStudio must be used inside StudioProvider');
  return ctx;
}

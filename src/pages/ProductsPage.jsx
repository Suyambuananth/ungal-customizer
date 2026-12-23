import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  Upload,
  FileCode,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/productsData';
import { ProductCard } from '../components/ProductCard';
import { useStudio } from '../hooks/useStudioContext';
import { SplitTextReveal } from '../animations/TextAnimations';
import { formatPrice } from '../utils/formatters';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedSubcategory, setSelectedSubcategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState(4500);
  const [sortBy, setSortBy] = useState('featured');

  // Direct Design Upload Studio state
  const { addToCart } = useStudio();
  const [uploadData, setUploadData] = useState(null);
  const [uploadDiscipline, setUploadDiscipline] = useState('3D Printing');
  const [uploadNotes, setUploadNotes] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && PRODUCT_CATEGORIES.some((c) => c.id === paramCat)) {
      setSelectedCategory(paramCat);
      setSelectedSubcategory('All');
    }
  }, [searchParams]);

  const activeCategoryObj =
    PRODUCT_CATEGORIES.find((c) => c.id === selectedCategory) || PRODUCT_CATEGORIES[0];

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    setSelectedSubcategory('All');
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedSubcategory !== 'All' && p.subcategory !== selectedSubcategory) return false;
      if (p.price > maxPrice) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.subcategory.toLowerCase().includes(q) &&
        !p.categoryLabel.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return Number(b.featured) - Number(a.featured);
    });
  }, [selectedCategory, selectedSubcategory, maxPrice, searchQuery, sortBy]);

  const handleQuickDesignUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadData({
          name: file.name,
          size: file.size,
          previewUrl: reader.result,
          isImage: true,
        });
      };
      reader.readAsDataURL(file);
    } else {
      setUploadData({
        name: file.name,
        size: file.size,
        previewUrl: null,
        isImage: false,
      });
    }
  };

  const addUploadedProjectToCart = () => {
    if (!uploadData) return;
    const baseProduct = PRODUCTS.find((p) => p.id === 'uc-3d-04') || PRODUCTS[0];
    addToCart(baseProduct, {
      selectedMaterial: `${uploadDiscipline} Custom Spec`,
      customText: uploadNotes || 'Customer direct design upload',
      uploadedFileName: uploadData.name,
    });
  };

  return (
    <main className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px] space-y-10">
        {/* Page Header */}
        <section className="rounded-3xl border-2 border-ink bg-pistachio-200 p-6 shadow-ink sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink bg-pistachio-50 px-3 py-1 font-jakarta text-xs font-bold tracking-wider text-raspberry uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                5 Precision Categories
              </span>
              <SplitTextReveal as="h1" className="mt-3 font-space text-3xl font-bold text-ink sm:text-5xl">
                Studio Products & Customizer
              </SplitTextReveal>
              <p className="mt-2 max-w-2xl font-inter text-sm text-ink/80 sm:text-base">
                Browse 3D Printing, Sublimation, Plate Printing, CO2 Laser, and CNC creations. Click
                any product for 360° 3D view, image zoom, or attach your own artwork.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-raspberry" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search mugs, MDR boxes, plates..."
                className="w-full rounded-2xl border-2 border-ink bg-pistachio-50 py-3 pr-9 pl-10 font-jakarta text-sm font-semibold text-ink placeholder:text-ink/45 focus:border-raspberry focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-ink/60 hover:text-raspberry"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Main Category Tabs */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`inline-flex items-center gap-2 rounded-2xl border-2 px-4 py-2.5 font-jakarta text-xs font-bold transition-all sm:text-sm ${
                  selectedCategory === cat.id
                    ? 'border-ink bg-raspberry text-pistachio-50 shadow-ink-sm'
                    : 'border-ink/30 bg-pistachio-100 text-ink hover:border-ink'
                }`}
              >
                <span className="opacity-70">{cat.badge}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Subcategories for Selected Category */}
          {activeCategoryObj.subcategories.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex flex-wrap items-center gap-2 border-t border-ink/15 pt-4"
            >
              <span className="mr-1 font-jakarta text-xs font-bold text-ink/65 uppercase">
                Subcategories:
              </span>
              {['All', ...activeCategoryObj.subcategories].map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSelectedSubcategory(sub)}
                  className={`rounded-full border px-3 py-1 font-jakarta text-xs font-bold transition-colors ${
                    selectedSubcategory === sub
                      ? 'border-ink bg-ink text-pistachio-100'
                      : 'border-ink/25 bg-pistachio-50 text-ink hover:border-raspberry'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </motion.div>
          )}

          {/* Price & Sort Filter Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-ink bg-pistachio-100 px-4 py-3">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 font-jakarta text-xs font-bold text-ink">
                <SlidersHorizontal className="h-4 w-4 text-raspberry" />
                <span>Max Price:</span>
                <span className="rounded-lg bg-raspberry px-2 py-0.5 text-pistachio-50">
                  {formatPrice(maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min={300}
                max={4500}
                step={100}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-44 accent-raspberry sm:w-56"
              />
              <div className="hidden gap-1.5 sm:flex">
                {[500, 1500, 2500, 4500].map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setMaxPrice(tier)}
                    className={`rounded-lg border px-2 py-0.5 font-jakarta text-[11px] font-bold ${
                      maxPrice === tier
                        ? 'border-ink bg-ink text-pistachio-100'
                        : 'border-ink/25 bg-pistachio-200 text-ink'
                    }`}
                  >
                    ≤{formatPrice(tier)}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-jakarta text-xs font-bold text-ink/70">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-xl border border-ink bg-pistachio-50 px-3 py-1.5 font-jakarta text-xs font-bold text-ink focus:border-raspberry focus:outline-none"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <p className="font-jakarta text-xs font-bold text-ink/75 uppercase">
              Showing {filteredProducts.length} studio creations
            </p>
            {(selectedCategory !== 'all' || searchQuery || maxPrice < 4500) && (
              <button
                type="button"
                onClick={() => {
                  handleCategoryChange('all');
                  setSearchQuery('');
                  setMaxPrice(4500);
                }}
                className="font-jakarta text-xs font-bold text-raspberry hover:underline"
              >
                Reset All Filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border-2 border-ink bg-pistachio-100 p-12 text-center shadow-ink-sm">
              <p className="font-space text-xl font-bold text-ink">No creations match your filters</p>
              <p className="mt-2 font-inter text-sm text-ink/75">
                Try increasing your max price slider or switching to “All Creations”.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          )}
        </section>

        {/* Customer Design Upload & Upload Preview Station */}
        <section className="rounded-3xl border-2 border-ink bg-pistachio-300/85 p-6 shadow-ink sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink bg-raspberry px-3 py-1 font-jakarta text-xs font-bold text-pistachio-50 uppercase">
                <Upload className="h-3.5 w-3.5" />
                Customer Design Upload
              </span>
              <h2 className="font-space text-2xl font-bold text-ink sm:text-3xl">
                Have Your Own 3D Mesh, Vector, or Artwork?
              </h2>
              <p className="font-inter text-sm leading-relaxed text-ink/80">
                Upload STL, OBJ, STEP, SVG, DXF, PNG, or JPG files to preview them right here and
                queue your custom fabrication job directly into your studio cart.
              </p>
            </div>

            <div className="grid gap-4 rounded-2xl border-2 border-ink bg-pistachio-100 p-5 sm:grid-cols-2 lg:col-span-7">
              <div className="space-y-3">
                <label className="block font-jakarta text-xs font-bold text-ink uppercase">
                  1. Fabrication Process
                </label>
                <select
                  value={uploadDiscipline}
                  onChange={(e) => setUploadDiscipline(e.target.value)}
                  className="w-full rounded-xl border-2 border-ink bg-pistachio-50 px-3 py-2 font-jakarta text-xs font-bold text-ink"
                >
                  <option>3D Printing</option>
                  <option>Sublimation</option>
                  <option>Plate Printing</option>
                  <option>CO2 Laser</option>
                  <option>CNC</option>
                </select>

                <label className="block font-jakarta text-xs font-bold text-ink uppercase">
                  2. Dimensions / Finish Notes
                </label>
                <input
                  type="text"
                  value={uploadNotes}
                  onChange={(e) => setUploadNotes(e.target.value)}
                  placeholder="e.g. 150mm height, matte black PLA+..."
                  className="w-full rounded-xl border-2 border-ink bg-pistachio-50 px-3 py-2 font-inter text-xs text-ink focus:border-raspberry focus:outline-none"
                />

                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink bg-pistachio-200 px-4 py-3 font-jakarta text-xs font-bold text-ink transition-colors hover:border-raspberry hover:bg-pistachio-50">
                  <Upload className="h-4 w-4 text-raspberry" />
                  <span>{uploadData ? 'Replace Uploaded File' : 'Choose Design File'}</span>
                  <input
                    type="file"
                    accept=".png,.jpg,.jpeg,.svg,.pdf,.stl,.obj,.3mf,.dxf"
                    onChange={handleQuickDesignUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Upload Preview Box */}
              <div className="flex flex-col justify-between rounded-2xl border-2 border-ink bg-pistachio-50 p-4">
                <div>
                  <span className="font-jakarta text-[10px] font-bold tracking-wider text-raspberry uppercase">
                    Live Upload Preview
                  </span>
                  {uploadData ? (
                    <div className="mt-2 space-y-2">
                      {uploadData.isImage && uploadData.previewUrl ? (
                        <img
                          src={uploadData.previewUrl}
                          alt="Design preview"
                          className="h-32 w-full rounded-xl border border-ink/20 object-contain bg-pistachio-200"
                        />
                      ) : (
                        <div className="flex h-32 flex-col items-center justify-center rounded-xl border border-ink bg-ink text-pistachio-100">
                          <FileCode className="h-8 w-8 text-raspberry" />
                          <span className="mt-1 font-jakarta text-xs font-bold">
                            CAD / Vector File Ready
                          </span>
                        </div>
                      )}
                      <div className="truncate font-jakarta text-xs font-bold text-ink">
                        {uploadData.name}
                      </div>
                      <div className="font-inter text-[11px] text-ink/65">
                        {(uploadData.size / 1024).toFixed(1)} KB · {uploadDiscipline}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3 flex h-36 items-center justify-center rounded-xl border border-dashed border-ink/30 bg-pistachio-200/50 p-4 text-center font-inter text-xs text-ink/65">
                      Your uploaded artwork thumbnail or 3D mesh specs will preview here instantly.
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  disabled={!uploadData}
                  onClick={addUploadedProjectToCart}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-ink bg-raspberry px-4 py-2.5 font-jakarta text-xs font-bold text-pistachio-50 shadow-ink-sm transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Add Uploaded Design to Cart
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

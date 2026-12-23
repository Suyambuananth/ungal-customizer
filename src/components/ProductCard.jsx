import { Heart, ShoppingBag, Eye, Sparkles, Upload } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStudio } from '../hooks/useStudioContext';
import { formatPrice } from '../utils/formatters';
import { Tilt3DCard } from '../animations/MouseInteractions';

export function ProductCard({ product, index = 0 }) {
  const { favourites, toggleFavourite, addToCart, setPreviewProduct } = useStudio();
  const isFav = favourites.includes(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.06 }}
    >
      <Tilt3DCard className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-ink bg-pistachio-100/95 shadow-ink-sm transition-shadow duration-300 hover:shadow-ink">
        {/* Image Container with Zoom & Quick Actions */}
        <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-ink bg-pistachio-300">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />

          {/* Top Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className="rounded-full border border-ink bg-pistachio-100/95 px-2.5 py-0.5 font-jakarta text-[10px] font-bold tracking-wide text-ink uppercase">
              {product.categoryLabel}
            </span>
            {product.badge && (
              <span className="inline-flex items-center gap-1 rounded-full border border-ink bg-raspberry px-2.5 py-0.5 font-jakarta text-[10px] font-bold tracking-wide text-pistachio-50 uppercase">
                <Sparkles className="h-2.5 w-2.5" />
                {product.badge}
              </span>
            )}
          </div>

          {/* Favourite Button */}
          <button
            type="button"
            onClick={() => toggleFavourite(product.id, product.name)}
            aria-label={`Favourite ${product.name}`}
            className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink transition-all duration-200 hover:scale-110 ${
              isFav
                ? 'bg-raspberry text-pistachio-50'
                : 'bg-pistachio-100/90 text-ink hover:bg-raspberry hover:text-pistachio-50'
            }`}
          >
            <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
          </button>

          {/* Bottom Hover Overlay Actions */}
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 opacity-100 transition-all duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
            <button
              type="button"
              onClick={() => setPreviewProduct(product)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 border-ink bg-pistachio-100/95 px-3 py-2 font-jakarta text-xs font-bold text-ink shadow-ink-sm transition-colors hover:bg-raspberry hover:text-pistachio-50"
              data-cursor="PREVIEW"
            >
              <Eye className="h-3.5 w-3.5" />
              3D / Zoom Preview
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="font-jakarta text-[11px] font-bold tracking-wider text-raspberry uppercase">
                {product.subcategory}
              </span>
              {product.supportsUpload && (
                <span className="inline-flex items-center gap-1 font-jakarta text-[10px] font-semibold text-ink/70">
                  <Upload className="h-3 w-3 text-raspberry" />
                  Custom File
                </span>
              )}
            </div>

            <h3
              onClick={() => setPreviewProduct(product)}
              className="cursor-pointer font-sora text-base font-bold leading-snug text-ink transition-colors group-hover:text-raspberry sm:text-lg"
            >
              {product.name}
            </h3>

            <p className="mt-1.5 line-clamp-2 font-inter text-xs leading-relaxed text-ink/75 sm:text-sm">
              {product.description}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-ink/15 pt-3.5">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-space text-xl font-bold text-ink">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="font-inter text-xs text-ink/50 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
              <span className="font-jakarta text-[10px] font-medium text-ink/65">
                Lead time: {product.leadTime}
              </span>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product)}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-ink bg-ink px-3.5 py-2 font-jakarta text-xs font-bold text-pistachio-100 transition-all hover:-translate-y-0.5 hover:border-raspberry hover:bg-raspberry hover:text-pistachio-50 hover:shadow-ink-sm"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Add
            </button>
          </div>
        </div>
      </Tilt3DCard>
    </motion.div>
  );
}

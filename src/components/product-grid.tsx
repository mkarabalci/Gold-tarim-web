'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Icon } from '@/components/icon'

export interface ProductCardData {
  id: number
  slug: string
  name: string
  seriesName: string | null
  categorySlug: string | null
  categoryName: string | null
  categoryIcon: string
  specLabels: string[]
  imageUrl: string | null
  imageAlt: string
}

interface ProductGridProps {
  categories: { slug: string; name: string }[]
  products: ProductCardData[]
  initialCategorySlug?: string
}

export function ProductGrid({ categories, products, initialCategorySlug }: ProductGridProps) {
  const initialActive =
    initialCategorySlug && categories.some((cat) => cat.slug === initialCategorySlug)
      ? initialCategorySlug
      : 'all'
  const [activeCategory, setActiveCategory] = useState(initialActive)

  const filteredProducts = useMemo(
    () =>
      activeCategory === 'all'
        ? products
        : products.filter((product) => product.categorySlug === activeCategory),
    [activeCategory, products],
  )

  return (
    <div>
      <div className="mb-9 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${
            activeCategory === 'all'
              ? 'border-accent bg-accent text-background'
              : 'border-border bg-surface text-[#e8e8e8] hover:border-accent'
          }`}
        >
          Tümü
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => setActiveCategory(cat.slug)}
            className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${
              activeCategory === cat.slug
                ? 'border-accent bg-accent text-background'
                : 'border-border bg-surface text-[#e8e8e8] hover:border-accent'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center text-[15px] text-[#5a5a5a]">
          Bu kategoride ürün bulunamadı.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/urunler/${product.slug}`}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition hover:-translate-y-1.5 hover:border-accent hover:shadow-[0_22px_46px_rgba(248,138,0,.16)]"
            >
              <div className="relative flex aspect-[4/3] items-center justify-center border-b border-border bg-[#141414]">
                {product.categoryName && (
                  <span className="absolute left-3 top-3 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[11px] font-bold text-accent">
                    {product.categoryName}
                  </span>
                )}
                {product.imageUrl ? (
                  <Image
                    src={product.imageUrl}
                    alt={product.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                ) : (
                  <Icon name={product.categoryIcon} className="h-11 w-11 text-[#3f3f3f]" />
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-extrabold">{product.name}</h3>
                {product.seriesName && (
                  <div className="mt-1.5 text-xs font-semibold text-muted">
                    {product.seriesName}
                  </div>
                )}
                {product.specLabels.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {product.specLabels.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-md border border-border bg-[#141414] px-2.5 py-1 text-xs font-semibold text-[#cfcfcf]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-4.5 inline-flex items-center gap-1.5 border-t border-[#232323] pt-4 text-sm font-bold text-accent">
                  İncele
                  <Icon name="arrow-right" className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

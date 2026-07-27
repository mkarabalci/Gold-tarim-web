import Link from 'next/link'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { Icon } from '@/components/icon'
import { ProductGrid, type ProductCardData } from '@/components/product-grid'
import type { Category, Media, Series } from '@/payload-types'

export const dynamic = 'force-dynamic'

function isMedia(value: number | Media | null | undefined): value is Media {
  return typeof value === 'object' && value !== null
}

function isSeries(value: number | Series | null | undefined): value is Series {
  return typeof value === 'object' && value !== null
}

function isCategory(value: number | Category | null | undefined): value is Category {
  return typeof value === 'object' && value !== null
}

export default async function UrunlerPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>
}) {
  const { kategori } = await searchParams
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const [categoriesResult, productsResult] = await Promise.all([
    payload.find({ collection: 'categories', sort: 'name', limit: 100 }),
    payload.find({ collection: 'products', sort: 'name', limit: 200, depth: 2 }),
  ])

  const products: ProductCardData[] = productsResult.docs.map((product) => {
    const series = isSeries(product.series) ? product.series : null
    const category = series && isCategory(series.category) ? series.category : null
    const coverImage = product.images?.find(isMedia) ?? null
    const specs = product.specs ?? []

    return {
      id: product.id,
      slug: product.slug,
      name: product.name,
      seriesName: series?.name ?? null,
      categorySlug: category?.slug ?? null,
      categoryName: category?.name ?? null,
      categoryIcon: category?.icon ?? 'package',
      specLabels: specs.slice(0, 2).map((spec) => `${spec.label}: ${spec.value}`),
      imageUrl: coverImage?.url ?? null,
      imageAlt: coverImage?.alt ?? product.name,
    }
  })

  return (
    <div className="bg-background">
      <section className="relative overflow-hidden border-b border-border">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'repeating-linear-gradient(135deg,#141414 0 14px,#181818 14px 28px)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(120% 100% at 85% 0%,rgba(248,138,0,0.10) 0%,rgba(13,13,13,0) 45%),linear-gradient(90deg,rgba(13,13,13,0.97) 0%,rgba(13,13,13,0.7) 100%)',
          }}
        />
        <div className="relative mx-auto max-w-[1200px] px-6 py-14 sm:py-24">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[#8a8a8a]">
            <Link href="/" className="hover:text-accent">
              Anasayfa
            </Link>
            <Icon name="chevron-right" className="h-3.5 w-3.5" />
            <span className="text-accent">Ürünler</span>
          </div>
          <h1 className="mt-4.5 max-w-[15ch] text-[36px] font-black leading-[1.02] sm:text-[56px] lg:text-[68px]">
            Ürün <span className="text-accent">Gamı</span>
          </h1>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-muted sm:text-lg lg:text-xl">
            Bahçe tipinden profesyonel tarıma; ihtiyacınıza göre tasarlanmış ürün grupları.
            Kategoriye göre filtreleyerek inceleyin.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-10 sm:py-16">
        <ProductGrid
          categories={categoriesResult.docs.map((cat) => ({ slug: cat.slug, name: cat.name }))}
          products={products}
          initialCategorySlug={kategori}
        />
      </section>
    </div>
  )
}

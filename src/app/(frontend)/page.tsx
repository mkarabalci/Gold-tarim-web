import { getPayload } from 'payload'

import Link from 'next/link'
import config from '@/payload.config'
import { HeroSection } from '@/components/hero-section'
import { CategoryGrid, type CategoryWithCount } from '@/components/category-grid'
import { FeaturedProduct } from '@/components/featured-product'
import { DealerNetwork, type DealerGroup } from '@/components/dealer-network'
import type { Dealer } from '@/payload-types'

export const dynamic = 'force-dynamic'

function groupDealersByLocation(dealers: Dealer[]): DealerGroup[] {
  const groups: DealerGroup[] = []
  const indexByKey = new Map<string, number>()

  for (const dealer of dealers) {
    const key = `${dealer.city}__${dealer.district ?? ''}`
    const existingIndex = indexByKey.get(key)
    if (existingIndex === undefined) {
      indexByKey.set(key, groups.length)
      groups.push({ city: dealer.city, district: dealer.district ?? null, dealers: [dealer] })
    } else {
      groups[existingIndex].dealers.push(dealer)
    }
  }

  return groups
}

export default async function HomePage() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const [categoriesResult, dealersResult, featuredResult, allProductsResult, siteSettings] =
    await Promise.all([
      payload.find({ collection: 'categories', sort: 'name', limit: 100 }),
      payload.find({ collection: 'dealers', sort: 'city', limit: 200 }),
      payload.find({
        collection: 'products',
        where: { tags: { contains: 'featured' } },
        limit: 1,
        depth: 2,
      }),
      payload.find({ collection: 'products', limit: 0 }),
      payload.findGlobal({ slug: 'site-settings' }),
    ])

  const categoriesWithCount: CategoryWithCount[] = await Promise.all(
    categoriesResult.docs.map(async (category) => {
      const productsInCategory = await payload.find({
        collection: 'products',
        where: { 'series.category': { equals: category.id } },
        limit: 0,
      })
      return { ...category, productCount: productsInCategory.totalDocs }
    }),
  )

  const dealerGroups = groupDealersByLocation(dealersResult.docs)
  const dealerGroupsPreview = dealerGroups.slice(0, 3)
  const featuredProduct = featuredResult.docs[0] ?? null

  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <HeroSection
        dealerCount={dealersResult.totalDocs}
        productCount={allProductsResult.totalDocs}
        foundingYear={siteSettings.foundingYear}
      />
      <CategoryGrid categories={categoriesWithCount} />
      {featuredProduct && (
        <FeaturedProduct product={featuredProduct} whatsappPhone={siteSettings.phone} />
      )}
      <DealerNetwork groups={dealerGroupsPreview} />
      <div className="mx-auto max-w-[1200px] px-6 pb-16 sm:pb-24 lg:pb-[120px]">
        <Link
          href="/bayiler"
          className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:opacity-80"
        >
          Tüm Bayileri Gör
        </Link>
      </div>
    </div>
  )
}

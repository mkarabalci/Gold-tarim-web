import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { Icon } from '@/components/icon'
import { isMedia, toWhatsAppNumber } from '@/lib/whatsapp'
import type { Category, Series } from '@/payload-types'

export const dynamic = 'force-dynamic'

function isSeries(value: number | Series | null | undefined): value is Series {
  return typeof value === 'object' && value !== null
}

function isCategory(value: number | Category | null | undefined): value is Category {
  return typeof value === 'object' && value !== null
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const [productResult, siteSettings] = await Promise.all([
    payload.find({
      collection: 'products',
      where: { slug: { equals: slug } },
      depth: 2,
      limit: 1,
    }),
    payload.findGlobal({ slug: 'site-settings' }),
  ])

  const product = productResult.docs[0]
  if (!product) {
    notFound()
  }

  const series = isSeries(product.series) ? product.series : null
  const category = series && isCategory(series.category) ? series.category : null
  const images = product.images?.filter(isMedia) ?? []
  const [coverImage, ...otherImages] = images
  const brochure = isMedia(product.brochure) ? product.brochure : null
  const specs = product.specs ?? []

  const relatedResult = category
    ? await payload.find({
        collection: 'products',
        where: {
          'series.category': { equals: category.id },
          id: { not_equals: product.id },
        },
        depth: 0,
        limit: 3,
      })
    : null
  const relatedProducts = relatedResult?.docs ?? []

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-[1200px] px-6 pt-6">
        <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[#8a8a8a]">
          <Link href="/" className="hover:text-accent">
            Anasayfa
          </Link>
          <Icon name="chevron-right" className="h-3.5 w-3.5" />
          <Link href="/urunler" className="hover:text-accent">
            Ürünler
          </Link>
          {category && (
            <>
              <Icon name="chevron-right" className="h-3.5 w-3.5" />
              <Link href={`/urunler?kategori=${category.slug}`} className="hover:text-accent">
                {category.name}
              </Link>
            </>
          )}
          <Icon name="chevron-right" className="h-3.5 w-3.5" />
          <span className="text-accent">{product.name}</span>
        </div>
      </div>

      <section className="mx-auto max-w-[1200px] px-6 py-8 sm:py-12">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="relative aspect-square overflow-hidden rounded-[18px] border border-border bg-[#141414]">
              {coverImage ? (
                <Image
                  src={coverImage.url ?? ''}
                  alt={coverImage.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Icon name={category?.icon ?? 'package'} className="h-16 w-16 text-[#3f3f3f]" />
                </div>
              )}
            </div>
            {otherImages.length > 0 && (
              <div className="mt-3.5 grid grid-cols-4 gap-3">
                {otherImages.map((image) => (
                  <div
                    key={image.id}
                    className="relative aspect-square overflow-hidden rounded-[11px] border border-border"
                  >
                    <Image src={image.url ?? ''} alt={image.alt} fill sizes="120px" className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            {category && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-bold text-accent">
                {category.name}
              </span>
            )}
            <h1 className="mt-4 text-[32px] font-black leading-[1.02] sm:text-[44px]">
              {product.name}
            </h1>
            {series && <div className="mt-2 text-sm font-semibold text-muted">{series.name}</div>}

            {specs.length > 0 && (
              <div className="mt-7 rounded-2xl border border-border bg-surface px-6">
                {specs.map((spec) => (
                  <div
                    key={spec.id ?? spec.label}
                    className="flex items-center justify-between gap-4 border-b border-[#232323] py-4 last:border-b-0"
                  >
                    <div className="text-[15px] font-medium text-muted">{spec.label}</div>
                    <div className="text-right text-[15px] font-bold">{spec.value}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3.5">
              <a
                href={`https://wa.me/${toWhatsAppNumber(siteSettings.phone)}?text=${encodeURIComponent(
                  `${product.name} hakkında bilgi almak istiyorum.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-[10px] bg-accent px-6 py-3.5 text-[15px] font-bold text-background transition hover:brightness-110"
              >
                <Icon name="message-circle" className="h-[18px] w-[18px]" />
                WhatsApp ile Bilgi Al
              </a>
              {brochure && (
                <a
                  href={brochure.url ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-[10px] border-[1.5px] border-[#3a3a3a] px-6 py-3.5 text-[15px] font-bold transition hover:border-accent hover:text-accent"
                >
                  <Icon name="file-down" className="h-[18px] w-[18px]" />
                  PDF Broşür İndir
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="border-t border-border bg-[#0a0a0a]">
          <div className="mx-auto max-w-[1200px] px-6 py-14 sm:py-20">
            <h2 className="text-2xl font-extrabold sm:text-3xl">İlgili Ürünler</h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {relatedProducts.map((related) => (
                <Link
                  key={related.id}
                  href={`/urunler/${related.slug}`}
                  className="rounded-2xl border border-border bg-surface p-6 transition hover:border-accent"
                >
                  <div className="text-lg font-extrabold">{related.name}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

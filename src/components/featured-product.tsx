import Image from 'next/image'
import Link from 'next/link'
import { Icon } from '@/components/icon'
import { isMedia, toWhatsAppNumber } from '@/lib/whatsapp'
import type { Product } from '@/payload-types'

interface FeaturedProductProps {
  product: Product
  whatsappPhone: string
}

export function FeaturedProduct({ product, whatsappPhone }: FeaturedProductProps) {
  const coverImage = product.images?.find(isMedia)
  const brochure = isMedia(product.brochure) ? product.brochure : null
  const specs = product.specs ?? []

  return (
    <section className="border-y border-border bg-[#0a0a0a]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-24 lg:py-[120px]">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          <div
            className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[18px] border border-border"
            style={
              coverImage
                ? undefined
                : {
                    backgroundImage:
                      'repeating-linear-gradient(135deg,#141414 0 14px,#191919 14px 28px)',
                  }
            }
          >
            <div className="absolute left-[18px] top-[18px] z-10 rounded-md bg-accent px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-background">
              ÖNE ÇIKAN MODEL
            </div>
            {coverImage ? (
              <Image
                src={coverImage.url ?? ''}
                alt={coverImage.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="p-5 text-center font-mono text-[13px] text-[#5a5a5a]">
                ürün görseli
                <br />
                {product.name}
              </div>
            )}
          </div>

          <div>
            <div className="text-[13px] font-bold uppercase tracking-[0.18em] text-accent">
              Teknik Özellikler
            </div>
            <h2 className="mt-3 text-[30px] font-black leading-tight sm:text-4xl lg:text-[48px]">
              {product.name}
            </h2>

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
                href={`https://wa.me/${toWhatsAppNumber(whatsappPhone)}`}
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
              <Link
                href={`/urunler/${product.slug}`}
                className="inline-flex items-center gap-2.5 rounded-[10px] border-[1.5px] border-[#3a3a3a] px-6 py-3.5 text-[15px] font-bold transition hover:border-accent hover:text-accent"
              >
                <Icon name="arrow-right" className="h-[18px] w-[18px]" />
                Detaylı İncele
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

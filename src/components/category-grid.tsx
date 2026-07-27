import Link from 'next/link'
import { Icon } from '@/components/icon'
import type { Category } from '@/payload-types'

export type CategoryWithCount = Category & { productCount: number }

export function CategoryGrid({ categories }: { categories: CategoryWithCount[] }) {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-16 sm:py-24 lg:py-[120px]">
      <div className="max-w-[640px]">
        <div className="text-[13px] font-bold uppercase tracking-[0.18em] text-accent">
          Ürün Kategorileri
        </div>
        <h2 className="mt-3.5 text-[30px] font-extrabold leading-tight sm:text-[40px] lg:text-[50px]">
          Her araziye, her işe uygun güç.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-[17px]">
          Bahçe tipinden profesyonel tarıma; ihtiyacınıza göre tasarlanmış ürün grupları.
        </p>
      </div>

      <div className="mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/urunler?kategori=${cat.slug}`}
            className="cursor-pointer rounded-2xl border border-border bg-surface p-[30px] transition hover:-translate-y-1.5 hover:border-accent hover:shadow-[0_22px_46px_rgba(248,138,0,.16)]"
          >
            <div className="flex h-[58px] w-[58px] items-center justify-center rounded-[13px] bg-accent/10 text-accent">
              <Icon name={cat.icon} className="h-7 w-7" />
            </div>
            <h3 className="mt-[22px] text-xl font-extrabold sm:text-[22px]">{cat.name}</h3>
            {cat.description && (
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{cat.description}</p>
            )}
            <div className="mt-[22px] inline-flex items-center gap-1.5 text-sm font-bold text-accent">
              {cat.productCount} model
              <Icon name="arrow-right" className="h-4 w-4" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

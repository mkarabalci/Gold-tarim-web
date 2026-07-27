import Link from 'next/link'
import { Icon } from '@/components/icon'

interface HeroSectionProps {
  dealerCount: number
  productCount: number
  foundingYear: number
}

export function HeroSection({ dealerCount, productCount, foundingYear }: HeroSectionProps) {
  const yearsOfExperience = new Date().getFullYear() - foundingYear

  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'repeating-linear-gradient(135deg,#141414 0 14px,#181818 14px 28px)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 100% at 80% 0%,rgba(248,138,0,0.10) 0%,rgba(13,13,13,0) 45%),linear-gradient(90deg,rgba(13,13,13,0.97) 0%,rgba(13,13,13,0.82) 45%,rgba(13,13,13,0.55) 100%)',
        }}
      />

      <div className="relative mx-auto max-w-[1200px] px-6 pb-12 pt-[70px] sm:pb-[72px] sm:pt-[130px]">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-accent">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          %100 Yerli Üretim
        </div>

        <h1 className="mt-6 max-w-[14ch] text-[40px] font-black leading-[1.02] sm:text-[64px] lg:text-[86px]">
          Yerli Üretim <span className="text-accent">Güçlü</span> Tarım Teknolojileri
        </h1>

        <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-muted sm:text-lg lg:text-xl">
          Ağır hizmet tipi çapa makineleri, motopomplar ve çok amaçlı motorlar. Türk üreticisinin
          toprağıyla test edilmiş, sahada dayanıklılığını kanıtlamış güç.
        </p>

        <div className="mt-8 flex flex-wrap gap-3.5">
          <Link
            href="/urunler"
            className="inline-flex items-center gap-2.5 rounded-[11px] bg-accent px-[30px] py-4 text-base font-bold text-background shadow-[0_10px_30px_rgba(248,138,0,.3)] transition hover:brightness-110"
          >
            <Icon name="book-open" className="h-[19px] w-[19px]" />
            Kataloğu İncele
          </Link>
          <Link
            href="/bayiler"
            className="inline-flex items-center gap-2.5 rounded-[11px] border-[1.5px] border-[#3a3a3a] px-[30px] py-4 text-base font-bold transition hover:border-accent hover:text-accent"
          >
            <Icon name="map-pin" className="h-[19px] w-[19px]" />
            Bayilerimizi Gör
          </Link>
        </div>

        <div className="mt-11 flex flex-wrap gap-8 border-t border-[#232323] pt-8 sm:mt-[72px] sm:gap-16">
          <div>
            <div className="font-heading text-[28px] font-black sm:text-4xl">
              {yearsOfExperience}
              <span className="text-accent">+</span>
            </div>
            <div className="text-[13px] font-medium text-muted">Yıl Üretim Tecrübesi</div>
          </div>
          <div>
            <div className="font-heading text-[28px] font-black sm:text-4xl">
              {dealerCount}
              <span className="text-accent">+</span>
            </div>
            <div className="text-[13px] font-medium text-muted">Türkiye Geneli Bayi</div>
          </div>
          <div>
            <div className="font-heading text-[28px] font-black sm:text-4xl">
              {productCount}
              <span className="text-accent">+</span>
            </div>
            <div className="text-[13px] font-medium text-muted">Farklı Model & Aksesuar</div>
          </div>
        </div>
      </div>
    </section>
  )
}

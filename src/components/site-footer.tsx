import Link from 'next/link'
import { Icon } from '@/components/icon'
import type { SiteSetting } from '@/payload-types'

const QUICK_LINKS = [
  { href: '/kurumsal', label: 'Kurumsal' },
  { href: '/urunler', label: 'Ürünler' },
  { href: '/bayiler', label: 'Bayilerimiz' },
  { href: '/iletisim', label: 'İletişim' },
]

export function SiteFooter({ siteSettings }: { siteSettings: SiteSetting }) {
  return (
    <footer className="border-t border-border bg-[#0a0a0a]">
      <div className="mx-auto max-w-[1200px] px-6 pb-10 pt-14 sm:pt-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="max-w-[320px]">
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-2xl font-black text-accent">GOLD</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                Tarım Makineleri
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Yerli üretim tarım makineleri. Toprağa değer katan güç, dayanıklılık ve yerinde
              servis.
            </p>
            {siteSettings.socialLinks && siteSettings.socialLinks.length > 0 && (
              <div className="mt-5 flex gap-2.5">
                {siteSettings.socialLinks.map((social) => (
                  <a
                    key={social.id ?? social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.platform}
                    className="flex h-10 w-10 items-center justify-center rounded-[9px] border border-border bg-surface text-muted transition hover:border-accent hover:text-accent"
                  >
                    <Icon name={social.platform} className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-[0.14em] text-foreground">
              İletişim
            </h4>
            <div className="mt-4.5 flex flex-col gap-3.5 text-sm text-muted">
              <div className="flex gap-2.5">
                <Icon name="map-pin" className="mt-0.5 h-[17px] w-[17px] flex-shrink-0 text-accent" />
                <span>{siteSettings.address}</span>
              </div>
              <a
                href={`tel:${siteSettings.phone.replace(/[^\d+]/g, '')}`}
                className="flex items-center gap-2.5 hover:text-accent"
              >
                <Icon name="phone" className="h-[17px] w-[17px] text-accent" />
                {siteSettings.phone}
              </a>
              <a
                href={`mailto:${siteSettings.email}`}
                className="flex items-center gap-2.5 hover:text-accent"
              >
                <Icon name="mail" className="h-[17px] w-[17px] text-accent" />
                {siteSettings.email}
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-[0.14em] text-foreground">
              Hızlı Erişim
            </h4>
            <div className="mt-4.5 flex flex-col gap-3">
              {QUICK_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="text-sm text-muted hover:text-accent">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-[0.14em] text-foreground">
              Çalışma Saatleri
            </h4>
            <p className="mt-4.5 text-sm leading-relaxed text-muted">{siteSettings.workingHours}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3.5 border-t border-border pt-6">
          <div className="text-[13px] text-[#5f5f5f]">
            © {new Date().getFullYear()} GOLD Tarım Makineleri. Tüm hakları saklıdır.
          </div>
          <div className="flex flex-wrap gap-5">
            <a href="#" className="text-[13px] text-[#8a8a8a] hover:text-accent">
              KVKK Aydınlatma Metni
            </a>
            <a href="#" className="text-[13px] text-[#8a8a8a] hover:text-accent">
              Gizlilik Politikası
            </a>
            <a href="#" className="text-[13px] text-[#8a8a8a] hover:text-accent">
              Kullanım Koşulları
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

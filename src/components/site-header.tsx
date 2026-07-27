'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Icon } from '@/components/icon'
import type { SiteSetting } from '@/payload-types'

const NAV_LINKS = [
  { href: '/kurumsal', label: 'Kurumsal' },
  { href: '/urunler', label: 'Ürünler' },
  { href: '/bayiler', label: 'Bayilerimiz' },
  { href: '/iletisim', label: 'İletişim' },
]

export function SiteHeader({ siteSettings }: { siteSettings: SiteSetting }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <div className="bg-[#111] border-b border-border">
        <div className="mx-auto max-w-[1200px] flex flex-wrap items-center justify-between gap-4 px-6 py-2 text-[13px] text-muted">
          <div className="flex items-center gap-2">
            <Icon name="map-pin" className="h-[15px] w-[15px] text-accent" />
            <span>{siteSettings.address}</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="phone" className="h-[15px] w-[15px] text-accent" />
            <a href={`tel:${siteSettings.phone.replace(/[^\d+]/g, '')}`} className="font-semibold text-foreground hover:text-accent">
              {siteSettings.phone}
            </a>
            <span className="text-[#3a3a3a]">|</span>
            <span>{siteSettings.workingHours}</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-border bg-background/[0.82] backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-5 px-6 py-3.5">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-heading text-2xl font-black tracking-tight text-accent">GOLD</span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              Tarım Makineleri
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[15px] font-semibold text-[#e8e8e8] transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/bayiler"
              className="hidden items-center gap-2 rounded-[9px] bg-accent px-[22px] py-[11px] text-sm font-bold text-background shadow-[0_6px_20px_rgba(248,138,0,.28)] transition hover:brightness-110 sm:inline-flex"
            >
              <Icon name="handshake" className="h-[17px] w-[17px]" />
              Bayi Ol
            </Link>
            <button
              type="button"
              aria-label="Menü"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
              className="flex h-11 w-11 items-center justify-center rounded-[9px] border border-border bg-surface text-foreground md:hidden"
            >
              <Icon name="menu" className="h-[22px] w-[22px]" />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="flex flex-col border-t border-border bg-background px-6 pb-5 pt-2 md:hidden">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#191919] py-3.5 text-base font-semibold last:border-b-0"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>
    </>
  )
}

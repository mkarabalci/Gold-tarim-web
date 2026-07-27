import Link from 'next/link'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { Icon } from '@/components/icon'
import { DealerDirectory } from '@/components/dealer-directory'

export const dynamic = 'force-dynamic'

export default async function BayilerPage() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const dealersResult = await payload.find({ collection: 'dealers', sort: 'city', limit: 500 })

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
            <span className="text-accent">Bayilerimiz</span>
          </div>
          <h1 className="mt-4.5 max-w-[16ch] text-[36px] font-black leading-[1.02] sm:text-[56px] lg:text-[68px]">
            Bayi &amp; <span className="text-accent">Servis</span> Ağı
          </h1>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-muted sm:text-lg lg:text-xl">
            Türkiye genelinde satış ve yetkili servis noktaları. İl seçin veya arayın; size en
            yakın GOLD noktasını bulun.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-10 sm:py-16">
        <DealerDirectory dealers={dealersResult.docs} />
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-14 sm:pb-24">
        <div className="relative overflow-hidden rounded-[22px] border border-border bg-surface p-9 sm:p-16">
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-[42ch]">
              <h2 className="text-[26px] font-extrabold leading-tight sm:text-[38px]">
                Bölgenizde GOLD bayisi olun.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Güçlü ürün gamı, rekabetçi koşullar ve yerinde servis desteği ile büyüyen ağımıza
                katılın.
              </p>
            </div>
            <Link
              href="/iletisim"
              className="inline-flex items-center gap-2.5 rounded-[11px] bg-accent px-[30px] py-4 text-base font-bold text-background transition hover:brightness-110"
            >
              <Icon name="handshake" className="h-[19px] w-[19px]" />
              Başvuru Yap
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

import Link from 'next/link'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { Icon } from '@/components/icon'

export const dynamic = 'force-dynamic'

export default async function KurumsalPage() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const [companyInfo, siteSettings, dealersResult, productsResult] = await Promise.all([
    payload.findGlobal({ slug: 'company-info' }),
    payload.findGlobal({ slug: 'site-settings' }),
    payload.find({ collection: 'dealers', limit: 0 }),
    payload.find({ collection: 'products', limit: 0 }),
  ])

  const yearsOfExperience = new Date().getFullYear() - siteSettings.foundingYear
  const timeline = companyInfo.timeline ?? []
  const factoryHighlights = companyInfo.factoryHighlights ?? []
  const certifications = companyInfo.certifications ?? []

  return (
    <div className="overflow-x-hidden bg-background">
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
            <span className="text-accent">Kurumsal</span>
          </div>
          <h1 className="mt-4.5 max-w-[16ch] text-[36px] font-black leading-[1.02] sm:text-[56px] lg:text-[68px]">
            Toprağa değer katan <span className="text-accent">yerli güç</span>.
          </h1>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg lg:text-xl">
            {companyInfo.factoryDescription}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-12 sm:py-18">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-surface p-7">
            <div className="font-heading text-[32px] font-black sm:text-[46px]">
              {yearsOfExperience}
              <span className="text-accent">+</span>
            </div>
            <div className="mt-1.5 text-sm font-medium text-muted">Yıl üretim tecrübesi</div>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-7">
            <div className="font-heading text-[32px] font-black sm:text-[46px]">
              {dealersResult.totalDocs}
              <span className="text-accent">+</span>
            </div>
            <div className="mt-1.5 text-sm font-medium text-muted">Türkiye geneli bayi</div>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-7">
            <div className="font-heading text-[32px] font-black sm:text-[46px]">
              {productsResult.totalDocs}
              <span className="text-accent">+</span>
            </div>
            <div className="mt-1.5 text-sm font-medium text-muted">Model &amp; aksesuar</div>
          </div>
        </div>
      </section>

      {timeline.length > 0 && (
        <section className="border-y border-border bg-[#0a0a0a]">
          <div className="mx-auto max-w-[1200px] px-6 py-14 sm:py-24">
            <div className="max-w-[640px]">
              <div className="text-[13px] font-bold uppercase tracking-[0.18em] text-accent">
                Şirket Hikayesi
              </div>
              <h2 className="mt-3.5 text-[30px] font-extrabold leading-tight sm:text-[40px] lg:text-[50px]">
                Bir atölyeden ulusal markaya.
              </h2>
            </div>

            <div className="mt-11 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {timeline.map((item) => (
                <div key={item.id ?? item.year} className="border-t-2 border-[#262626] pt-6">
                  <div className="font-heading text-2xl font-black text-accent">{item.year}</div>
                  <div className="mt-2 text-base font-bold">{item.title}</div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-[1200px] px-6 py-14 sm:py-24">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-[18px] border border-border bg-surface p-7 sm:p-9">
            <div className="flex h-14 w-14 items-center justify-center rounded-[13px] bg-accent/10 text-accent">
              <Icon name="target" className="h-[27px] w-[27px]" />
            </div>
            <h3 className="mt-5.5 text-2xl font-extrabold">Misyonumuz</h3>
            <p className="mt-3 text-base leading-relaxed text-muted">{companyInfo.mission}</p>
          </div>
          <div className="rounded-[18px] border border-border bg-surface p-7 sm:p-9">
            <div className="flex h-14 w-14 items-center justify-center rounded-[13px] bg-accent/10 text-accent">
              <Icon name="eye" className="h-[27px] w-[27px]" />
            </div>
            <h3 className="mt-5.5 text-2xl font-extrabold">Vizyonumuz</h3>
            <p className="mt-3 text-base leading-relaxed text-muted">{companyInfo.vision}</p>
          </div>
        </div>
      </section>

      {factoryHighlights.length > 0 && (
        <section className="border-y border-border bg-[#0a0a0a]">
          <div className="mx-auto max-w-[1200px] px-6 py-14 sm:py-24">
            <div className="text-[13px] font-bold uppercase tracking-[0.18em] text-accent">
              Üretim Tesisi
            </div>
            <h2 className="mt-3.5 max-w-[36ch] text-[28px] font-extrabold leading-tight sm:text-[44px]">
              Baştan sona kendi hattımızda.
            </h2>
            <p className="mt-4 max-w-[70ch] text-base leading-relaxed text-muted">
              {companyInfo.factoryDescription}
            </p>
            <div className="mt-6 flex flex-col gap-3.5">
              {factoryHighlights.map((highlight) => (
                <div key={highlight.id ?? highlight.text} className="flex items-center gap-3">
                  <Icon name="check-circle-2" className="h-5 w-5 text-accent" />
                  <span className="text-[15px] font-medium text-[#e8e8e8]">{highlight.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {certifications.length > 0 && (
        <section className="mx-auto max-w-[1200px] px-6 py-14 sm:py-24">
          <div className="max-w-[640px]">
            <div className="text-[13px] font-bold uppercase tracking-[0.18em] text-accent">
              Kalite &amp; Sertifikalar
            </div>
            <h2 className="mt-3.5 text-[28px] font-extrabold leading-tight sm:text-[44px]">
              Belgeli üretim, garantili güven.
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((cert) => (
              <div
                key={cert.id ?? cert.name}
                className="flex flex-col gap-3.5 rounded-2xl border border-border bg-surface p-6.5"
              >
                <Icon name={cert.icon} className="h-[30px] w-[30px] text-accent" />
                <div className="font-heading text-lg font-extrabold">{cert.name}</div>
                <div className="text-sm leading-relaxed text-muted">{cert.description}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-[1200px] px-6 pb-14 sm:pb-24">
        <div className="relative overflow-hidden rounded-[22px] border border-border bg-surface p-9 sm:p-16">
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-[38ch]">
              <h2 className="text-[26px] font-extrabold leading-tight sm:text-[38px]">
                Bayimiz olmak ister misiniz?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Güçlü bayi ağımıza katılın, bölgenizde GOLD gücünü temsil edin.
              </p>
            </div>
            <Link
              href="/iletisim"
              className="inline-flex items-center gap-2.5 rounded-[11px] bg-accent px-[30px] py-4 text-base font-bold text-background transition hover:brightness-110"
            >
              <Icon name="arrow-right" className="h-[19px] w-[19px]" />
              İletişime Geç
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

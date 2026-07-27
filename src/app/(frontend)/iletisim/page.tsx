import { getPayload } from 'payload'

import config from '@/payload.config'
import Link from 'next/link'
import { Icon } from '@/components/icon'
import { toWhatsAppNumber } from '@/lib/whatsapp'

export const dynamic = 'force-dynamic'

const FIELD_CLASS =
  'w-full rounded-[11px] border border-border bg-surface px-4 py-3.5 text-[15px] text-foreground outline-none placeholder:text-[#5a5a5a] focus:border-accent'

export default async function IletisimPage() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const siteSettings = await payload.findGlobal({ slug: 'site-settings' })
  const telHref = `tel:${siteSettings.phone.replace(/[^\d+]/g, '')}`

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
            <span className="text-accent">İletişim</span>
          </div>
          <h1 className="mt-4.5 max-w-[16ch] text-[36px] font-black leading-[1.02] sm:text-[56px] lg:text-[68px]">
            Bize <span className="text-accent">ulaşın</span>.
          </h1>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-muted sm:text-lg lg:text-xl">
            Ürün bilgisi, bayilik başvurusu veya servis talebi için formu doldurun ya da
            doğrudan fabrikamıza ulaşın.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-10 sm:py-16">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-[32px]">Mesaj Gönderin</h2>
            <form className="mt-6 flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[13px] font-semibold text-muted">
                    Ad Soyad: 
                  </label>
                  <input required placeholder="Adınız Soyadınız" className={FIELD_CLASS} />
                </div>
                <div>
                  <label className="mb-2 block text-[13px] font-semibold text-muted">
                    Telefon: 
                  </label>
                  <input required placeholder="0___ ___ __ __" className={FIELD_CLASS} />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-[13px] font-semibold text-muted">E-posta: </label>
                <input
                  required
                  type="email"
                  placeholder="ornek@eposta.com"
                  className={FIELD_CLASS}
                />
              </div>
              <div>
                <label className="mb-2 block text-[13px] font-semibold text-muted">Konu: </label>
                <select className={FIELD_CLASS}>
                  <option>Ürün Bilgisi</option>
                  <option>Bayilik Başvurusu</option>
                  <option>Servis / Yedek Parça</option>
                  <option>Diğer</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-[13px] font-semibold text-muted">
                  Mesajınız: 
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Mesajınızı yazın..."
                  className={`${FIELD_CLASS} resize-y`}
                />
              </div>
              <label className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted">
                <input required type="checkbox" className="mt-0.5 h-4 w-4 accent-accent" />
                <span>KVKK kapsamında kişisel verilerimin işlenmesini onaylıyorum.</span>
              </label>
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2.5 rounded-[11px] bg-accent px-[30px] py-4 text-base font-bold text-background transition hover:brightness-110"
              >
                <Icon name="send" className="h-[18px] w-[18px]" />
                Gönder
              </button>
              <p className="text-xs leading-relaxed text-[#5a5a5a]">
                Bu form şu anda hazırlık aşamasında; hızlı dönüş için lütfen telefon veya
                WhatsApp üzerinden ulaşın.
              </p>
            </form>
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border border-border bg-surface p-6.5">
              <h3 className="text-xl font-extrabold">Fabrika &amp; Merkez</h3>
              <div className="mt-5 flex flex-col gap-4.5">
                <div className="flex gap-3.5">
                  <Icon
                    name="map-pin"
                    className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent"
                  />
                  <div>
                    <div className="text-[13px] font-semibold text-muted">Adres</div>
                    <div className="mt-1 text-[15px] leading-relaxed text-[#e8e8e8]">
                      {siteSettings.address}
                    </div>
                  </div>
                </div>
                <div className="flex gap-3.5">
                  <Icon name="phone" className="h-5 w-5 flex-shrink-0 text-accent" />
                  <div>
                    <div className="text-[13px] font-semibold text-muted">Telefon</div>
                    <a href={telHref} className="mt-1 block text-[15px] text-[#e8e8e8] hover:text-accent">
                      {siteSettings.phone}
                    </a>
                  </div>
                </div>
                <div className="flex gap-3.5">
                  <Icon name="mail" className="h-5 w-5 flex-shrink-0 text-accent" />
                  <div>
                    <div className="text-[13px] font-semibold text-muted">E-posta</div>
                    <a
                      href={`mailto:${siteSettings.email}`}
                      className="mt-1 block text-[15px] text-[#e8e8e8] hover:text-accent"
                    >
                      {siteSettings.email}
                    </a>
                  </div>
                </div>
                <div className="flex gap-3.5">
                  <Icon name="clock" className="h-5 w-5 flex-shrink-0 text-accent" />
                  <div>
                    <div className="text-[13px] font-semibold text-muted">Çalışma Saatleri</div>
                    <div className="mt-1 text-[15px] leading-relaxed text-[#e8e8e8]">
                      {siteSettings.workingHours}
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-5.5 flex gap-3">
                <a
                  href={`https://wa.me/${toWhatsAppNumber(siteSettings.phone)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-[10px] border border-accent/30 bg-accent/10 px-3 py-3 text-sm font-bold text-accent transition hover:bg-accent/20"
                >
                  <Icon name="message-circle" className="h-[17px] w-[17px]" />
                  WhatsApp
                </a>
                <a
                  href={telHref}
                  className="flex flex-1 items-center justify-center gap-2 rounded-[10px] border border-border bg-[#141414] px-3 py-3 text-sm font-bold text-foreground transition hover:border-accent hover:text-accent"
                >
                  <Icon name="phone-call" className="h-[17px] w-[17px]" />
                  Ara
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

import { Icon } from '@/components/icon'
import type { Dealer } from '@/payload-types'

export interface DealerGroup {
  city: string
  district: string | null
  dealers: Dealer[]
}

export const BADGE_LABELS: Record<
  NonNullable<Dealer['type']>[number],
  { label: string; icon: string }
> = {
  sales: { label: 'Satış Bayisi', icon: 'store' },
  service: { label: 'Yetkili Servis', icon: 'badge-check' },
}

export function DealerNetwork({ groups }: { groups: DealerGroup[] }) {
  return (
    <section id="bayiler" className="mx-auto max-w-[1200px] px-6 py-16 sm:py-24 lg:py-[120px]">
      <div className="max-w-[640px]">
        <div className="text-[13px] font-bold uppercase tracking-[0.18em] text-accent">
          Bayi & Servis Ağı
        </div>
        <h2 className="mt-3.5 text-[30px] font-extrabold leading-tight sm:text-[40px] lg:text-[50px]">
          Size en yakın yetkili nokta.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-[17px]">
          Satış ve yetkili servis desteği Türkiye genelinde. İl ve ilçeye göre listelenmiştir.
        </p>
      </div>

      <div className="mt-11 flex flex-col gap-10">
        {groups.map((group) => (
          <div key={`${group.city}-${group.district ?? ''}`}>
            <div className="mb-4.5 flex items-center gap-2.5">
              <Icon name="map-pin" className="h-5 w-5 text-accent" />
              <h3 className="text-xl font-extrabold">
                {group.district ? `${group.city} / ${group.district}` : group.city}
              </h3>
              <span className="h-px flex-1 bg-[#232323]" />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.dealers.map((dealer) => (
                <div
                  key={dealer.id}
                  className="rounded-2xl border border-border bg-surface p-[22px] transition hover:border-[#3a3a3a]"
                >
                  <div className="text-[17px] font-bold">{dealer.name}</div>
                  {dealer.type && dealer.type.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {dealer.type.map((badgeType) => {
                        const badge = BADGE_LABELS[badgeType]
                        return (
                          <span
                            key={badgeType}
                            className="inline-flex items-center gap-1.5 rounded-full border border-accent/28 bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent"
                          >
                            <Icon name={badge.icon} className="h-[13px] w-[13px]" />
                            {badge.label}
                          </span>
                        )
                      })}
                    </div>
                  )}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`tel:${dealer.phone.replace(/[^\d+]/g, '')}`}
                      className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#e8e8e8] hover:text-accent"
                    >
                      <Icon name="phone" className="h-4 w-4 text-muted" />
                      {dealer.phone}
                    </a>
                    {dealer.mapLink && (
                      <a
                        href={dealer.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:opacity-80"
                      >
                        <Icon name="navigation" className="h-[15px] w-[15px]" />
                        Yol Tarifi
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

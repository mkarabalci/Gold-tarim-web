'use client'

import { useMemo, useState } from 'react'
import { Icon } from '@/components/icon'
import { BADGE_LABELS } from '@/components/dealer-network'
import { groupDealersByLocation } from '@/lib/dealers'
import type { Dealer } from '@/payload-types'

export function DealerDirectory({ dealers }: { dealers: Dealer[] }) {
  const [search, setSearch] = useState('')
  const [activeCity, setActiveCity] = useState('all')

  const cities = useMemo(
    () =>
      Array.from(new Set(dealers.map((dealer) => dealer.city))).sort((a, b) =>
        a.localeCompare(b, 'tr'),
      ),
    [dealers],
  )

  const filteredDealers = useMemo(() => {
    const query = search.trim().toLocaleLowerCase('tr')
    return dealers.filter((dealer) => {
      const matchesCity = activeCity === 'all' || dealer.city === activeCity
      const matchesSearch =
        !query ||
        [dealer.name, dealer.city, dealer.district ?? '']
          .join(' ')
          .toLocaleLowerCase('tr')
          .includes(query)
      return matchesCity && matchesSearch
    })
  }, [dealers, search, activeCity])

  const groups = useMemo(() => groupDealersByLocation(filteredDealers), [filteredDealers])

  return (
    <div>
      <div className="relative mb-5.5">
        <Icon
          name="search"
          className="absolute left-4 top-1/2 h-[19px] w-[19px] -translate-y-1/2 text-[#5a5a5a]"
        />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Bayi adı, il veya ilçe ara..."
          className="w-full rounded-xl border border-border bg-surface py-3.5 pl-[46px] pr-4 text-[15px] text-foreground outline-none placeholder:text-[#5a5a5a]"
        />
      </div>

      <div className="mb-9 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => setActiveCity('all')}
          className={`rounded-full border px-[18px] py-2.5 text-sm font-bold transition ${
            activeCity === 'all'
              ? 'border-accent bg-accent text-background'
              : 'border-border bg-surface text-[#e8e8e8] hover:border-accent'
          }`}
        >
          Tüm İller
        </button>
        {cities.map((city) => (
          <button
            key={city}
            type="button"
            onClick={() => setActiveCity(city)}
            className={`rounded-full border px-[18px] py-2.5 text-sm font-bold transition ${
              activeCity === city
                ? 'border-accent bg-accent text-background'
                : 'border-border bg-surface text-[#e8e8e8] hover:border-accent'
            }`}
          >
            {city}
          </button>
        ))}
      </div>

      {groups.length === 0 ? (
        <div className="py-16 text-center text-[15px] text-[#5a5a5a]">
          Aramanızla eşleşen bayi bulunamadı.
        </div>
      ) : (
        <div className="flex flex-col gap-10">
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
      )}
    </div>
  )
}

import type { Dealer } from '@/payload-types'
import type { DealerGroup } from '@/components/dealer-network'

export function groupDealersByLocation(dealers: Dealer[]): DealerGroup[] {
  const groups: DealerGroup[] = []
  const indexByKey = new Map<string, number>()

  for (const dealer of dealers) {
    const key = `${dealer.city}__${dealer.district ?? ''}`
    const existingIndex = indexByKey.get(key)
    if (existingIndex === undefined) {
      indexByKey.set(key, groups.length)
      groups.push({ city: dealer.city, district: dealer.district ?? null, dealers: [dealer] })
    } else {
      groups[existingIndex].dealers.push(dealer)
    }
  }

  return groups
}

import { getPayload } from 'payload'
import config from './src/payload.config.ts'

const payload = await getPayload({ config })

await payload.updateGlobal({
  slug: 'site-settings',
  data: {
    address: 'Organize Sanayi Bölgesi, 3. Cadde No:12, Konya / Türkiye',
    phone: '0332 000 00 00',
    email: 'info@goldtarim.com',
    workingHours: 'Hafta içi 08:30 – 18:00',
    foundingYear: 2001,
    socialLinks: [
      { platform: 'facebook', url: 'https://facebook.com/goldtarim' },
      { platform: 'instagram', url: 'https://instagram.com/goldtarim' },
    ],
  },
})

const cat1 = await payload.create({ collection: 'categories', data: { name: 'Çapa Makineleri', slug: 'test-capa-makineleri', icon: 'sprout', description: 'Ağır hizmet tipi benzinli ve dizel çapa makineleri.' } })
const cat2 = await payload.create({ collection: 'categories', data: { name: 'Motopomplar', slug: 'test-motopomplar', icon: 'droplets', description: 'Yüksek debili sulama ve tahliye pompaları.' } })

const ser1 = await payload.create({ collection: 'series', data: { name: 'HD Serisi', slug: 'test-hd-serisi', category: cat1.id } })
const ser2 = await payload.create({ collection: 'series', data: { name: 'Pompa Serisi', slug: 'test-pompa-serisi', category: cat2.id } })

const p1 = await payload.create({
  collection: 'products',
  data: {
    name: 'GOLD 130 HD',
    slug: 'test-gold-130-hd',
    series: ser1.id,
    tags: ['featured'],
    specs: [
      { label: 'Motor Gücü', value: '7 HP Benzinli' },
      { label: 'Vites Sayısı', value: '2 İleri 1 Geri' },
      { label: 'Ağırlık', value: '85 kg' },
    ],
  },
})
const p2 = await payload.create({ collection: 'products', data: { name: 'GOLD 90 D', slug: 'test-gold-90-d', series: ser1.id } })
const p3 = await payload.create({ collection: 'products', data: { name: 'GOLD Pompa 3 inç', slug: 'test-gold-pompa-3', series: ser2.id } })

const dealer1 = await payload.create({ collection: 'dealers', data: { name: 'Öztürk Tarım Makineleri', city: 'Konya', district: 'Karatay', phone: '0332 111 22 33', type: ['sales', 'service'], mapLink: 'https://maps.google.com' } })
const dealer2 = await payload.create({ collection: 'dealers', data: { name: 'Ege Tarım Ekipmanları', city: 'Manisa', district: 'Akhisar', phone: '0236 222 33 44', type: ['sales'] } })

console.log(JSON.stringify({ cat1: cat1.id, cat2: cat2.id, ser1: ser1.id, ser2: ser2.id, p1: p1.id, p2: p2.id, p3: p3.id, dealer1: dealer1.id, dealer2: dealer2.id }))
process.exit(0)

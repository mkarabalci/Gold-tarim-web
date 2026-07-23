import React from 'react'
import { Archivo, Barlow } from 'next/font/google'
import type { Metadata } from 'next'
import './globals.css'

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  variable: '--font-archivo',
  display: 'swap',
})

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-barlow',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'GOLD Tarım Makineleri',
  description:
    'Yerli üretim çapa makineleri, motopomplar ve çok amaçlı motorlar. GOLD Tarım Makineleri.',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="tr" className={`${archivo.variable} ${barlow.variable}`}>
      <body>{children}</body>
    </html>
  )
}

import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'स्वामी विवेकानंद - संपूर्ण ग्रंथ',
  description: 'स्वामी विवेकानंदांवर मराठी पुस्तक',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="mr">
      <body>{children}</body>
    </html>
  )
}

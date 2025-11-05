import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Video Dubbing Studio - Advanced Multi-Language Dubbing',
  description: 'Professional video dubbing with real-time voice cloning, background preservation, and multi-language support',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

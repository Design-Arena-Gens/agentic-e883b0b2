import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '3D Video Maker',
  description: 'Transform images into stunning 3D videos for social media',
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

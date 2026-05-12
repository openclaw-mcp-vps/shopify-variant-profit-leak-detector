import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shopify Variant Profit Leak Detector',
  description: 'Find hidden profit leaks in your Shopify product variants. Identify unprofitable combinations, shipping weight mismatches, and pricing inconsistencies.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="eabcbb2a-d0d8-4864-af71-554b794143ce"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

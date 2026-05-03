import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Webhook Endpoint Health Monitor — Monitor webhook reliability across all services',
  description: 'Track webhook delivery success rates, retry patterns, failure reasons, and SLA compliance. Get alerted when endpoints go down.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0b522b5e-5465-48c7-b190-b6ff2e598657"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

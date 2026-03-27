import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Providers } from './providers'
import { Chatbot } from '@/components/Chatbot'
import { ChatbotProvider } from '@/lib/chatbot-context'

export const metadata: Metadata = {
  title: 'BMS College of Engineering',
  description: 'A futuristic, interactive university website with immersive experiences',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: 'cover',
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <ChatbotProvider>
            <Navbar />
            {children}
            <Chatbot />
          </ChatbotProvider>
        </Providers>
      </body>
    </html>
  )
}

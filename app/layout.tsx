import type { Metadata, Viewport } from 'next'
import './globals.css'
import { AuthProvider } from '@/lib/auth'
import { ThemeProvider } from '@/lib/theme'

export const metadata: Metadata = {
  title: 'SomromScan Mobile',
  description: 'MRV Platform สำหรับคาร์บอนเครดิต T-VER',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#2C5F2D',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body>
        <ThemeProvider>
          <AuthProvider>
            <div className="mobile-shell">{children}</div>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

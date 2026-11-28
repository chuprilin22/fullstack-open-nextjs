import type { Metadata } from 'next'
import AuthSessionProvider from './components/SessionProvider'
import NavBar from './components/NavBar'
import './globals.css'

export const metadata: Metadata = {
  title: 'Full Stack Open Blog',
  description: 'Next.js blog application for Full Stack Open exercises',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AuthSessionProvider>
          <header><NavBar /></header>
          {children}
        </AuthSessionProvider>
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import AuthSessionProvider from './components/SessionProvider'
import NavBar from './components/NavBar'
import NotificationProvider from './components/NotificationProvider'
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
          <NotificationProvider>
            <header><NavBar /></header>
            {children}
          </NotificationProvider>
        </AuthSessionProvider>
      </body>
    </html>
  )
}

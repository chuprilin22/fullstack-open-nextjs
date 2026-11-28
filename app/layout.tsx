import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'Full Stack Open Blog',
  description: 'Next.js blog application for Full Stack Open exercises',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav><Link href="/">Home</Link><Link href="/blogs">Blogs</Link><Link href="/users">Users</Link></nav>
        </header>
        {children}
      </body>
    </html>
  )
}

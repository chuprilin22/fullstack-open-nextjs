'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

const NotificationContext = createContext<(message: string) => void>(() => {})

export function useNotification() {
  return useContext(NotificationContext)
}

export default function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState('')
  const pathname = usePathname()
  const show = useCallback((next: string) => setMessage(next), [])

  useEffect(() => {
    const flash = document.cookie.split('; ').find((value) => value.startsWith('flash='))
    if (flash) {
      queueMicrotask(() => setMessage(decodeURIComponent(flash.slice(6))))
      document.cookie = 'flash=; Path=/; Max-Age=0; SameSite=Lax'
    }
  }, [pathname])

  return <NotificationContext.Provider value={show}>
    {message && <div className="notification" role="status" data-testid="notification">{message}</div>}
    {children}
  </NotificationContext.Provider>
}

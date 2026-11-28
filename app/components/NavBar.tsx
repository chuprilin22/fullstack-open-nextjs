'use client'

import Link from 'next/link'
import { signOut, useSession } from 'next-auth/react'

export default function NavBar() {
  const { data: session } = useSession()
  return (
    <nav>
      <Link href="/">home</Link>
      <Link href="/blogs">blogs</Link>
      <Link href="/users">users</Link>
      {session ? (
        <>
          <Link href="/me">me</Link>
          <Link href="/blogs/new">add a blog</Link>
          <span>{session.user?.name}</span>
          <button type="button" onClick={() => signOut({ callbackUrl: '/' })}>Logout</button>
        </>
      ) : (
        <>
          <Link href="/login">login</Link>
          <Link href="/register">register</Link>
        </>
      )}
    </nav>
  )
}

'use client'

import Link from 'next/link'
import { signOut, useSession } from 'next-auth/react'

export default function NavBar() {
  const { data: session } = useSession()
  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/blogs">Blogs</Link>
      <Link href="/users">Users</Link>
      {session ? (
        <>
          <Link href="/blogs/new">Add a blog</Link>
          <span>{session.user?.name}</span>
          <button type="button" onClick={() => signOut({ callbackUrl: '/' })}>Log out</button>
        </>
      ) : (
        <>
          <Link href="/login">Log in</Link>
          <Link href="/register">Register</Link>
        </>
      )}
    </nav>
  )
}

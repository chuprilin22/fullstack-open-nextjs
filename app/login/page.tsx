'use client'

import { useState, type FormEvent } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    const formData = new FormData(event.currentTarget)
    const result = await signIn('credentials', {
      username: formData.get('username'),
      password: formData.get('password'),
      redirect: false,
    })
    if (result?.error) {
      setError('Invalid username or password.')
    } else {
      router.push('/')
      router.refresh()
    }
  }

  return (
    <main>
      <h1>Log in</h1>
      <form method="post" onSubmit={handleSubmit}>
        <label htmlFor="username">Username</label>
        <input id="username" name="username" required />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required />
        {error && <p role="alert">{error}</p>}
        <button type="submit">Log in</button>
      </form>
    </main>
  )
}

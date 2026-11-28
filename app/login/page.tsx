'use client'

import { useState, type FormEvent } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useNotification } from '../components/NotificationProvider'

export default function LoginPage() {
  const router = useRouter()
  const notify = useNotification()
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
      notify('Logged in successfully')
      router.push('/')
      router.refresh()
    }
  }

  return (
    <main>
      <h1>Login</h1>
      <form method="post" onSubmit={handleSubmit}>
        <label htmlFor="username">Username</label>
        <input id="username" name="username" required />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required />
        {error && <p role="alert" data-testid="error-message">{error}</p>}
        <button type="submit" data-testid="login-button">Login</button>
      </form>
    </main>
  )
}

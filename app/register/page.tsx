'use client'

import { useActionState } from 'react'
import { registerUser } from '../actions/users'

export default function RegisterPage() {
  const [state, formAction, pending] = useActionState(registerUser, { error: '' })
  return (
    <main>
      <h1>Register</h1>
      <form action={formAction}>
        <label htmlFor="username">Username</label>
        <input id="username" name="username" required minLength={4} />
        <label htmlFor="name">Name</label>
        <input id="name" name="name" required />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required minLength={4} />
        <label htmlFor="passwordConfirm">Confirm password</label>
        <input id="passwordConfirm" name="passwordConfirm" type="password" required minLength={4} />
        {state.error && <p role="alert">{state.error}</p>}
        <button type="submit" disabled={pending}>Register</button>
      </form>
    </main>
  )
}

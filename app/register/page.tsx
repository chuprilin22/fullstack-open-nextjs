'use client'

import { useActionState } from 'react'
import { registerUser, type RegistrationState } from '../actions/users'

const initialState: RegistrationState = { errors: {}, values: { username: '', name: '' } }

export default function RegisterPage() {
  const [state, formAction, pending] = useActionState(registerUser, initialState)
  return (
    <main>
      <h1>Register</h1>
      <form action={formAction}>
        <label htmlFor="username">Username</label>
        <input id="username" name="username" defaultValue={state.values.username} />
        {state.errors.username && <p role="alert" data-testid="username-error">{state.errors.username}</p>}
        <label htmlFor="name">Name</label>
        <input id="name" name="name" defaultValue={state.values.name} />
        {state.errors.name && <p role="alert" data-testid="name-error">{state.errors.name}</p>}
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" />
        {state.errors.password && <p role="alert" data-testid="password-error">{state.errors.password}</p>}
        <label htmlFor="passwordConfirm">Confirm Password</label>
        <input id="passwordConfirm" name="passwordConfirm" type="password" />
        {state.errors.passwordConfirm && <p role="alert" data-testid="passwordConfirm-error">{state.errors.passwordConfirm}</p>}
        <button type="submit" data-testid="register-button" disabled={pending}>Register</button>
      </form>
    </main>
  )
}

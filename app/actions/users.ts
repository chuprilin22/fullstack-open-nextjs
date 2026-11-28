'use server'

import bcrypt from 'bcryptjs'
import { eq } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { db } from '@/db'
import { users } from '@/db/schema'

export type RegistrationState = {
  errors: Partial<Record<'username' | 'name' | 'password' | 'passwordConfirm', string>>
  values: { username: string; name: string }
}

export async function registerUser(_previous: RegistrationState, formData: FormData): Promise<RegistrationState> {
  const username = String(formData.get('username') || '').trim()
  const name = String(formData.get('name') || '').trim()
  const password = String(formData.get('password') || '')
  const passwordConfirm = String(formData.get('passwordConfirm') || '')

  const errors: RegistrationState['errors'] = {}
  if (username.length < 4) errors.username = 'Username must have at least 4 characters.'
  if (!name) errors.name = 'Name is required.'
  if (password.length < 4) errors.password = 'Password must have at least 4 characters.'
  if (password !== passwordConfirm) errors.passwordConfirm = 'Passwords do not match.'
  if (Object.keys(errors).length) return { errors, values: { username, name } }
  if (await db.query.users.findFirst({ where: eq(users.username, username) })) {
    return { errors: { username: 'Username is already taken.' }, values: { username, name } }
  }

  try {
    await db.insert(users).values({ username, name, passwordHash: await bcrypt.hash(password, 10) })
  } catch (error) {
    if (error instanceof Error && /duplicate key|unique constraint/i.test(error.message)) {
      return { errors: { username: 'Username is already taken.' }, values: { username, name } }
    }
    throw error
  }
  redirect('/login')
}

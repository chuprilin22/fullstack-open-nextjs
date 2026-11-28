'use server'

import bcrypt from 'bcryptjs'
import { eq } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { db } from '@/db'
import { users } from '@/db/schema'

export type RegistrationState = { error: string }

export async function registerUser(_previous: RegistrationState, formData: FormData): Promise<RegistrationState> {
  const username = String(formData.get('username') || '').trim()
  const name = String(formData.get('name') || '').trim()
  const password = String(formData.get('password') || '')
  const passwordConfirm = String(formData.get('passwordConfirm') || '')

  if (username.length < 4) return { error: 'Username must have at least 4 characters.' }
  if (!name) return { error: 'Name is required.' }
  if (password.length < 4) return { error: 'Password must have at least 4 characters.' }
  if (password !== passwordConfirm) return { error: 'Passwords do not match.' }
  if (await db.query.users.findFirst({ where: eq(users.username, username) })) {
    return { error: 'Username is already taken.' }
  }

  try {
    await db.insert(users).values({ username, name, passwordHash: await bcrypt.hash(password, 10) })
  } catch (error) {
    if (error instanceof Error && /duplicate key|unique constraint/i.test(error.message)) {
      return { error: 'Username is already taken.' }
    }
    throw error
  }
  redirect('/login')
}

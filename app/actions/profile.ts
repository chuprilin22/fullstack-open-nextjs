'use server'

import { randomUUID } from 'node:crypto'
import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { db } from '@/db'
import { users } from '@/db/schema'
import { getCurrentUser } from '../services/session'
import { addToReadingList, markAsRead } from '../services/readingList'

export async function generateToken() {
  const user = await getCurrentUser()
  if (!user) throw new Error('Sign in required')
  await db.update(users).set({ token: randomUUID() }).where(eq(users.id, user.id))
  revalidatePath('/me')
}

export async function addBlogToReadingList(formData: FormData) {
  const user = await getCurrentUser()
  if (!user) throw new Error('Sign in required')
  const blogId = Number(formData.get('blogId'))
  if (!Number.isInteger(blogId) || blogId < 1) return
  await addToReadingList(user.id, blogId)
  revalidatePath('/me')
  revalidatePath(`/blogs/${blogId}`)
}

export async function markBlogAsRead(formData: FormData) {
  const user = await getCurrentUser()
  if (!user) throw new Error('Sign in required')
  const entryId = Number(formData.get('entryId'))
  if (!Number.isInteger(entryId) || entryId < 1) return
  await markAsRead(user.id, entryId)
  revalidatePath('/me')
}

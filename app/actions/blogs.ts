'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'
import { addBlog, likeBlog } from '../services/blogs'
import { auth } from '@/auth'

export type BlogFormState = {
  errors: Partial<Record<'title' | 'author' | 'url', string>>
  values: { title: string; author: string; url: string }
}

export async function createBlog(_previous: BlogFormState, formData: FormData): Promise<BlogFormState> {
  if (!(await auth())) redirect('/login')
  const title = String(formData.get('title') || '').trim()
  const author = String(formData.get('author') || '').trim()
  const url = String(formData.get('url') || '').trim()
  const errors: BlogFormState['errors'] = {}
  if (title.length < 5) errors.title = 'Title must have at least 5 characters.'
  if (author.length < 5) errors.author = 'Author must have at least 5 characters.'
  if (url.length < 5) errors.url = 'URL must have at least 5 characters.'
  if (Object.keys(errors).length) return { errors, values: { title, author, url } }

  await addBlog(title, author, url)
  ;(await cookies()).set('flash', 'Blog created successfully', { path: '/', maxAge: 30, sameSite: 'lax' })
  revalidatePath('/blogs')
  redirect('/blogs')
}

export async function addLike(formData: FormData) {
  const id = String(formData.get('id') || '')
  if (!(await likeBlog(id))) return
  revalidatePath(`/blogs/${id}`)
  revalidatePath('/blogs')
}

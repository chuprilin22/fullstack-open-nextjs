'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { addBlog, likeBlog } from '../services/blogs'

export async function createBlog(formData: FormData) {
  const title = String(formData.get('title') || '').trim()
  const author = String(formData.get('author') || '').trim()
  const url = String(formData.get('url') || '').trim()
  if (!title || !author || !url) return

  await addBlog(title, author, url)
  revalidatePath('/blogs')
  redirect('/blogs')
}

export async function addLike(formData: FormData) {
  const id = String(formData.get('id') || '')
  if (!(await likeBlog(id))) return
  revalidatePath(`/blogs/${id}`)
  revalidatePath('/blogs')
}

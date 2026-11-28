'use client'

import { useActionState } from 'react'
import { createBlog, type BlogFormState } from '../../actions/blogs'

const initialState: BlogFormState = {
  errors: {},
  values: { title: '', author: '', url: '' },
}

export default function NewBlogPage() {
  const [state, formAction, pending] = useActionState(createBlog, initialState)
  return (
    <main>
      <h1>New blog</h1>
      <form action={formAction}>
        <label htmlFor="title">Title</label>
        <input id="title" name="title" defaultValue={state.values.title} required minLength={5} />
        {state.errors.title && <p role="alert">{state.errors.title}</p>}
        <label htmlFor="author">Author</label>
        <input id="author" name="author" defaultValue={state.values.author} required minLength={5} />
        {state.errors.author && <p role="alert">{state.errors.author}</p>}
        <label htmlFor="url">URL</label>
        <input id="url" name="url" type="url" defaultValue={state.values.url} required minLength={5} />
        {state.errors.url && <p role="alert">{state.errors.url}</p>}
        <button type="submit" data-testid="create-blog-button" disabled={pending}>Create</button>
      </form>
    </main>
  )
}

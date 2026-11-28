import { createBlog } from '../../actions/blogs'

export default function NewBlogPage() {
  return (
    <main>
      <h1>New blog</h1>
      <form action={createBlog}>
        <label htmlFor="title">Title</label>
        <input id="title" name="title" required />
        <label htmlFor="author">Author</label>
        <input id="author" name="author" required />
        <label htmlFor="url">URL</label>
        <input id="url" name="url" type="url" required />
        <button type="submit">Create blog</button>
      </form>
    </main>
  )
}

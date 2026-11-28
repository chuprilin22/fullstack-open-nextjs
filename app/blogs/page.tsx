import Link from 'next/link'
import { getBlogs } from '../services/blogs'

type Props = { searchParams: Promise<{ filter?: string }> }

export default async function BlogsPage({ searchParams }: Props) {
  const filter = ((await searchParams).filter || '').trim()
  const blogs = (await getBlogs())
    .filter((blog) => blog.title.toLowerCase().includes(filter.toLowerCase()))
    .toSorted((a, b) => b.likes - a.likes)

  return (
    <main>
      <h1>Blogs</h1>
      <form action="/blogs" method="get">
        <label htmlFor="filter">Search by title</label>
        <input id="filter" name="filter" data-testid="filter-input" defaultValue={filter} />
        <button type="submit" data-testid="search-button">Search</button>
      </form>
      <p><Link href="/blogs/new">Add a blog</Link></p>
      <ul data-testid="blogs-list">
        {blogs.map((blog) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link> by {blog.author} ({blog.likes} likes)
          </li>
        ))}
      </ul>
      {blogs.length === 0 && <p>No blogs found.</p>}
    </main>
  )
}

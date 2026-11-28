import { notFound } from 'next/navigation'
import { and, eq } from 'drizzle-orm'
import { db } from '@/db'
import { readingList } from '@/db/schema'
import { addLike } from '../../actions/blogs'
import { addBlogToReadingList } from '../../actions/profile'
import { getBlogById } from '../../services/blogs'
import { getCurrentUser } from '../../services/session'

type Props = { params: Promise<{ id: string }> }

export default async function BlogPage({ params }: Props) {
  const { id } = await params
  const blog = await getBlogById(id)
  if (!blog) notFound()
  const user = await getCurrentUser()
  const existingEntry = user ? await db.query.readingList.findFirst({
    where: and(eq(readingList.userId, user.id), eq(readingList.blogId, blog.id)),
  }) : null

  return (
    <main data-testid="blog-detail">
      <h1 data-testid="blog-title">{blog.title}</h1>
      <p data-testid="blog-author">By {blog.author}</p>
      <p><a href={blog.url}>{blog.url}</a></p>
      <p>Likes: {blog.likes}</p>
      <form action={addLike}>
        <input type="hidden" name="id" value={blog.id} />
        <button type="submit">Like</button>
      </form>
      {user && user.id !== blog.userId && !existingEntry && <form action={addBlogToReadingList}>
        <input type="hidden" name="blogId" value={blog.id} />
        <button type="submit" data-testid="add-to-reading-list-button">Add to reading list</button>
      </form>}
    </main>
  )
}

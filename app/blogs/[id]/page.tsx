import { notFound } from 'next/navigation'
import { addLike } from '../../actions/blogs'
import { getBlogById } from '../../services/blogs'

type Props = { params: Promise<{ id: string }> }

export default async function BlogPage({ params }: Props) {
  const { id } = await params
  const blog = await getBlogById(id)
  if (!blog) notFound()

  return (
    <main>
      <h1>{blog.title}</h1>
      <p>By {blog.author}</p>
      <p><a href={blog.url}>{blog.url}</a></p>
      <p>Likes: {blog.likes}</p>
      <form action={addLike}>
        <input type="hidden" name="id" value={blog.id} />
        <button type="submit">Like</button>
      </form>
    </main>
  )
}

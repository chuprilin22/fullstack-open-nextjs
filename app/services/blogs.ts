export type Blog = {
  id: string
  title: string
  author: string
  url: string
  likes: number
}

const blogs: Blog[] = [
  { id: '1', title: 'React patterns', author: 'Alice', url: 'https://example.com/react', likes: 3 },
  { id: '2', title: 'Learning Next.js', author: 'Bob', url: 'https://example.com/next', likes: 7 },
  { id: '3', title: 'A note on TypeScript', author: 'Cara', url: 'https://example.com/typescript', likes: 1 },
]

export const getBlogs = () => blogs

export const getBlogById = (id: string) => blogs.find((blog) => blog.id === id)

export const addBlog = (title: string, author: string, url: string) => {
  const id = String(Math.max(0, ...blogs.map((blog) => Number(blog.id))) + 1)
  const blog = { id, title, author, url, likes: 0 }
  blogs.push(blog)
  return blog
}

export const likeBlog = (id: string) => {
  const blog = getBlogById(id)
  if (blog) blog.likes += 1
  return blog
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { getUserByUsername } from "../../services/users";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ username: string }> };

export default async function UserPage({ params }: Props) {
  const { username } = await params;
  const user = await getUserByUsername(username);
  if (!user) notFound();

  return (
    <main>
      <h1>{user.name}</h1>
      <h2>Blogs</h2>
      <ul>
        {user.blogs.map((blog) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

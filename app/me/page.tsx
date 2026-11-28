import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getCurrentUser } from '../services/session'
import { getReadingList } from '../services/readingList'
import { generateToken, markBlogAsRead } from '../actions/profile'

export const dynamic = 'force-dynamic'

export default async function MePage() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  const entries = await getReadingList(user.id)
  const unread = entries.filter((entry) => !entry.read)
  const read = entries.filter((entry) => entry.read)

  return <main>
    <h1>My page</h1>
    <section data-testid="user-profile">
      <h2 data-testid="user-name">{user.name}</h2>
      <p data-testid="user-username">Username: {user.username}</p>
    </section>
    <section data-testid="api-token-section">
      <h2>API token</h2>
      {user.token ? <p data-testid="token-display"><code data-testid="api-token">{user.token}</code></p>
        : <p data-testid="no-token-message">No token generated yet.</p>}
      <form action={generateToken}><button data-testid="generate-token-button" type="submit">Generate new token</button></form>
    </section>
    <section data-testid="reading-list-section">
      <h2>Reading list</h2>
      {entries.length === 0 && <p data-testid="empty-reading-list">Your reading list is empty.</p>}
      <div data-testid="unread-section">
        <h3>Unread</h3>
        {unread.length ? <ul>{unread.map((entry) => <li key={entry.id}>
          <Link href={`/blogs/${entry.blogId}`}>{entry.blog.title}</Link>
          <form action={markBlogAsRead} className="inline-form">
            <input type="hidden" name="entryId" value={entry.id} />
            <button type="submit" data-testid={`mark-read-${entry.id}`}>Mark as read</button>
          </form>
        </li>)}</ul> : <p data-testid="no-unread-blogs">No unread blogs.</p>}
      </div>
      <div data-testid="read-section">
        <h3>Read</h3>
        {read.length ? <ul>{read.map((entry) => <li key={entry.id}><Link href={`/blogs/${entry.blogId}`}>{entry.blog.title}</Link></li>)}</ul>
          : <p>No read blogs.</p>}
      </div>
    </section>
  </main>
}

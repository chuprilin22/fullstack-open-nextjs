import Link from 'next/link'

export default function Home() {
  return (
    <main>
      <h1>Blog app</h1>
      <p>Browse the <Link href="/blogs">blogs</Link> or add your own.</p>
    </main>
  )
}

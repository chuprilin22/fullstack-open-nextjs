import { eq } from 'drizzle-orm'
import { db } from '@/db'
import { users } from '@/db/schema'

export async function GET(request: Request) {
  const header = request.headers.get('authorization')
  if (!header?.startsWith('Bearer ')) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  const token = header.slice(7).trim()
  if (!token) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  const user = await db.query.users.findFirst({ where: eq(users.token, token) })
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  return Response.json({ id: user.id, username: user.username, name: user.name })
}

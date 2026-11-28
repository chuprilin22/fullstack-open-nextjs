import bcrypt from 'bcryptjs'
import { db } from '@/db'
import { users } from '@/db/schema'

export async function POST(request: Request) {
  if (process.env.NODE_ENV === 'production') {
    return Response.json({ error: 'This endpoint is not available in production' }, { status: 403 })
  }
  const body = await request.json().catch(() => null)
  if (!body || typeof body.username !== 'string' || typeof body.name !== 'string' || typeof body.password !== 'string') {
    return Response.json({ error: 'Invalid user' }, { status: 400 })
  }
  const [user] = await db.insert(users).values({
    username: body.username,
    name: body.name,
    passwordHash: await bcrypt.hash(body.password, 10),
  }).returning({ id: users.id, username: users.username, name: users.name })
  return Response.json(user, { status: 201 })
}

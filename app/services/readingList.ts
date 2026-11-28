import { and, eq } from 'drizzle-orm'
import { db } from '@/db'
import { readingList } from '@/db/schema'

export async function getReadingList(userId: number) {
  return db.query.readingList.findMany({
    where: eq(readingList.userId, userId),
    with: { blog: true },
    orderBy: readingList.id,
  })
}

export async function addToReadingList(userId: number, blogId: number) {
  await db.insert(readingList).values({ userId, blogId }).onConflictDoNothing()
}

export async function markAsRead(userId: number, entryId: number) {
  await db.update(readingList).set({ read: true })
    .where(and(eq(readingList.id, entryId), eq(readingList.userId, userId)))
}

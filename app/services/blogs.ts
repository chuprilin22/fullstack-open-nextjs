import { desc, eq, sql } from "drizzle-orm";
import { db } from "../../db";
import { blogs, readingList } from "../../db/schema";
import { getCurrentUser } from "./session";

export const getBlogs = () =>
  db.select().from(blogs).orderBy(desc(blogs.likes));

export const getBlogById = async (id: string) => {
  const blogId = Number(id);
  if (!Number.isInteger(blogId)) return undefined;
  const result = await db.select().from(blogs).where(eq(blogs.id, blogId));
  return result[0];
};

export const addBlog = async (title: string, author: string, url: string) => {
  const user = await getCurrentUser();
  if (!user) throw new Error("Sign in to add a blog");
  const result = await db.insert(blogs).values({ title, author, url, userId: user.id }).returning();
  await db.insert(readingList).values({ userId: user.id, blogId: result[0].id });
  return result[0];
};

export const likeBlog = async (id: string) => {
  const blogId = Number(id);
  if (!Number.isInteger(blogId)) return undefined;
  const result = await db
    .update(blogs)
    .set({ likes: sql`${blogs.likes} + 1` })
    .where(eq(blogs.id, blogId))
    .returning();
  return result[0];
};

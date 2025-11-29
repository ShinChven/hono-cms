import { Hono } from 'hono'
import { sign } from 'hono/jwt'
import { db } from '../db'
import { users, posts } from '../db/schema'
import { eq } from 'drizzle-orm'
import { SECRET_KEY, authMiddleware } from './auth'

const api = new Hono()

// Auth
api.post('/auth/login', async (c) => {
  const { username, password } = await c.req.json()
  // Simple check (in real app, hash password)
  const user = await db.select().from(users).where(eq(users.username, username)).get()

  if (!user || user.password !== password) {
    return c.json({ error: 'Invalid credentials' }, 401)
  }

  const token = await sign({ id: user.id, username: user.username, role: user.role }, SECRET_KEY)
  return c.json({ token })
})

api.post('/auth/register', async (c) => {
  const { username, password } = await c.req.json()
  try {
    const result = await db.insert(users).values({ username, password, role: 'admin' }).returning().get()
    return c.json(result)
  } catch (e) {
    return c.json({ error: 'User already exists' }, 400)
  }
})

// Protected Routes
const protectedApi = new Hono()
protectedApi.use('/*', authMiddleware)

protectedApi.get('/posts', async (c) => {
  const allPosts = await db.select().from(posts).all()
  return c.json(allPosts)
})

protectedApi.post('/posts', async (c) => {
  const { title, content } = await c.req.json()
  const payload = c.get('jwtPayload')
  const newPost = await db.insert(posts).values({
    title,
    content,
    authorId: payload.id
  }).returning().get()
  return c.json(newPost)
})

api.route('/', protectedApi)

export default api

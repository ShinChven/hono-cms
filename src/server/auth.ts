import { Context, Next } from 'hono'
import { jwt } from 'hono/jwt'

export const SECRET_KEY = 'your-secret-key' // In production, use env var

export const authMiddleware = jwt({
  secret: SECRET_KEY,
})

export async function adminMiddleware(c: Context, next: Next) {
  const payload = c.get('jwtPayload')
  if (payload && payload.role === 'admin') {
    await next()
  } else {
    return c.json({ error: 'Unauthorized' }, 403)
  }
}

import { Hono } from 'hono'
import { renderToString } from 'react-dom/server'
import { serveStatic } from '@hono/node-server/serve-static' // or cloudflare
import React from 'react'
import HomeApp from '../client/home/App'

import api from './api'

const app = new Hono()

app.route('/api', api)

// Serve static files
app.use('/assets/*', serveStatic({ root: './dist' }))

// Console SPA
app.get('/console/*', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>CMS Console</title>
        <script type="module" src="/src/client/console/index.tsx"></script>
      </head>
      <body>
        <div id="root"></div>
      </body>
    </html>
  `)
})

// Home SSR
app.get('/', async (c, next) => {
  if (c.req.path.includes('.')) {
    return await next()
  }
  const html = renderToString(<HomeApp />)
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>CMS Home</title>
        <script type="module" src="/src/client/home/index.tsx"></script>
      </head>
      <body>
        <div id="root">${html}</div>
      </body>
    </html>
  `)
})

export default app

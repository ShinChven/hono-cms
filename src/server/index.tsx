import { Hono } from 'hono'
import { renderToString } from 'react-dom/server'
import { serveStatic } from '@hono/node-server/serve-static' // or cloudflare
import React from 'react'
import HomeApp from '../client/home/App'

import api from './api'
import { getAssets } from './utils'

const app = new Hono()

app.route('/api', api)

// Serve static files
app.use('/assets/*', serveStatic({ root: './dist' }))

// Console SPA
app.get('/console/*', async (c) => {
  const assets = await getAssets('src/client/console/index.html')
  const cssLinks = assets.css.map((href: string) => `<link rel="stylesheet" href="${href}">`).join('\n')
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>CMS Console</title>
        ${cssLinks}
        <script type="module" src="${assets.script}"></script>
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
  const assets = await getAssets('src/client/home/index.tsx')
  const cssLinks = assets.css.map(href => `<link rel="stylesheet" href="${href}">`).join('\n')
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>CMS Home</title>
        ${cssLinks}
        <script type="module" src="${assets.script}"></script>
      </head>
      <body>
        <div id="root">${html}</div>
      </body>
    </html>
  `)
})

export default app

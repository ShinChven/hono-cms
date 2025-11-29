import { defineConfig } from 'vite'
import devServer from '@hono/vite-dev-server'
import adapter from '@hono/vite-dev-server/node'

export default defineConfig({
  server: {
    port: 3000,
  },
  plugins: [
    devServer({
      entry: 'src/server/index.tsx',
      adapter,
      exclude: [
        /^\/src\/client\/.+/,
        /^\/client\/.+/,
        /^\/assets\/.+/,
        /^\/node_modules\/.+/,
        /^\/@.+/
      ]
    }),
    {
      name: 'remove-use-client',
      transform(code, id) {
        if (id.includes('node_modules') && (code.includes('"use client"') || code.includes("'use client'"))) {
          return {
            code: code.replace(/['"]use client['"];?/g, ''),
            map: null
          }
        }
      }
    }
  ],
  build: {
    manifest: true,
    rollupOptions: {
      input: {
        console: './src/client/console/index.html',
        home: './src/client/home/index.tsx'
      }
    }
  }
})

import { readFile } from 'node:fs/promises'

let manifest: Record<string, any> | null = null

async function getManifest() {
  if (manifest) return manifest
  try {
    const content = await readFile('./dist/.vite/manifest.json', 'utf-8')
    manifest = JSON.parse(content)
    return manifest
  } catch (e) {
    console.error('Failed to load manifest:', e)
    return null
  }
}

export async function getAssets(name: string) {
  if (import.meta.env.PROD) {
    const m = await getManifest()
    if (m && m[name]) {
      const entry = m[name]
      return {
        script: `/${entry.file}`,
        css: entry.css ? entry.css.map((c: string) => `/${c}`) : []
      }
    }
  }

  // Dev mode fallbacks
  if (name === 'src/client/console/index.html') {
    return {
      script: '/src/client/console/index.tsx',
      css: []
    }
  }
  if (name === 'src/client/home/index.tsx') {
    return {
      script: '/src/client/home/index.tsx',
      css: []
    }
  }

  return {
    script: '',
    css: []
  }
}

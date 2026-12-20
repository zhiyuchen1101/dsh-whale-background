import { readFile } from 'node:fs/promises'
import z from '@deepseek-ai/schemastery'

export const inject = ['webServer']

export const Config = z.object({
  image: z
    .string()
    .pattern(/^[1-7]$/)
    .default('2')
    .description('Wallpaper photo number (1–7)')
    .volatile(),
})

const BASE = '/dsh-whale-ocean-glass'
const WALLPAPER_COUNT = 7
const cached = new Map()

async function readAsset(relative) {
  let bytes = cached.get(relative)
  if (bytes === undefined) {
    bytes = await readFile(new URL(relative, import.meta.url))
    cached.set(relative, bytes)
  }
  return bytes
}

function assetRoute(path, relative) {
  return {
    kind: 'exact',
    path,
    auth: 'anonymous',
    resource: async () =>
      new Response(await readAsset(relative), {
        headers: {
          'content-type': 'image/jpeg',
          'cache-control': 'no-cache',
        },
      }),
  }
}

function chosenImage(config) {
  const value = config.image.get()
  return typeof value === 'string' && /^[1-7]$/.test(value) ? value : '2'
}

export function apply(ctx, config) {
  ctx.effect(() => {
    const disposers = []
    for (let id = 1; id <= WALLPAPER_COUNT; id += 1) {
      disposers.push(
        ctx.webServer.register(assetRoute(`${BASE}/wallpapers/${id}.jpg`, `./wallpapers/${id}.jpg`)),
        ctx.webServer.register(assetRoute(`${BASE}/thumbs/${id}.jpg`, `./thumbs/${id}.jpg`)),
      )
    }
    // This was the only image URL in earlier versions. Keep it for pages that
    // still ask for it, and answer with the image selected in this profile so
    // the first paint matches the saved choice even before the picker loads.
    disposers.push(
      ctx.webServer.register({
        kind: 'exact',
        path: `${BASE}/image.jpg`,
        auth: 'anonymous',
        resource: async () =>
          new Response(await readAsset(`./wallpapers/${chosenImage(config)}.jpg`), {
            headers: {
              'content-type': 'image/jpeg',
              'cache-control': 'no-cache',
            },
          }),
      }),
    )
    return () => {
      for (const dispose of disposers) dispose()
    }
  }, 'whale-background: image routes')
}

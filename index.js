import { readFile } from 'node:fs/promises'

const IMAGE = new URL('./whale-2.jpg', import.meta.url)
const image = readFile(IMAGE)

export const inject = ['webServer']

export function apply(ctx) {
  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        path: '/dsh-whale-ocean-glass/image.jpg',
        auth: 'anonymous',
        resource: async () =>
          new Response(await image, {
            headers: {
              'content-type': 'image/jpeg',
              'cache-control': 'no-cache',
            },
          }),
      }),
    'whale-background: image route',
  )
}

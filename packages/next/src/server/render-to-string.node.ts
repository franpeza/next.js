import type { ReactElement } from 'react'
import { renderToPipeableStream } from 'react-dom/server'
import { Writable } from 'node:stream'

type PrerenderToNodeStream =
  typeof import('react-dom/static').prerenderToNodeStream

let prerenderToNodeStream: PrerenderToNodeStream | undefined
try {
  // Available from React 19. Unlike `renderToPipeableStream` waiting for
  // `onAllReady`, it rejects when React hits a fatal error after the shell.
  prerenderToNodeStream = (
    require('react-dom/static') as typeof import('react-dom/static')
  ).prerenderToNodeStream
} catch {}

function renderWithPipeableStream(element: ReactElement): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    const destination = new Writable({
      write(chunk: Buffer, _encoding, callback) {
        chunks.push(chunk)
        callback()
      },
      final(callback) {
        resolve(Buffer.concat(chunks).toString('utf8'))
        callback()
      },
    })

    const { pipe } = renderToPipeableStream(element, {
      onAllReady() {
        pipe(destination)
      },
      onShellError: reject,
    })
  })
}

export async function renderToString(element: ReactElement): Promise<string> {
  if (!prerenderToNodeStream) {
    return renderWithPipeableStream(element)
  }
  const { prelude } = await prerenderToNodeStream(element)
  let html = ''
  prelude.setEncoding('utf8')
  for await (const chunk of prelude) {
    html += chunk
  }
  return html
}

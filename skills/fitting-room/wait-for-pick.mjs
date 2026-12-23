#!/usr/bin/env node
// Waits for one pick from the switcher in the browser, prints it, and exits.
//   node wait-for-pick.mjs [--port 4777]
// Listens on this computer only, and accepts picks only from pages served by this computer.
import { createServer } from 'node:http'

const at = process.argv.indexOf('--port')
const port = at > 0 ? Number(process.argv[at + 1]) : 4777
const MAX = 20_000

const isLocal = (origin) => {
  try {
    const { hostname } = new URL(origin)
    return ['localhost', '127.0.0.1', '[::1]'].includes(hostname) || hostname.endsWith('.localhost')
  } catch {
    return false
  }
}

const server = createServer((req, res) => {
  const { origin } = req.headers
  if (!isLocal(origin)) return res.writeHead(403).end()
  res.setHeader('Access-Control-Allow-Origin', origin)
  res.setHeader('Access-Control-Allow-Headers', 'content-type')
  res.setHeader('Access-Control-Allow-Private-Network', 'true')
  if (req.method === 'OPTIONS') return res.writeHead(204).end()
  if (req.method !== 'POST' || !req.headers['content-type']?.startsWith('application/json')) return res.writeHead(405).end()

  let body = ''
  req.setEncoding('utf8')
  req.on('data', (chunk) => {
    body += chunk
    if (body.length > MAX) req.destroy()
  })
  req.on('end', () => {
    let pick
    try {
      const { decision, choice, name, note } = JSON.parse(body)
      if (choice !== null && !Number.isInteger(choice)) throw new Error('bad choice')
      pick = { decision: String(decision ?? ''), choice, name: name == null ? null : String(name), note: String(note ?? '').trim() }
    } catch {
      return res.writeHead(400).end()
    }
    res.writeHead(200).end('ok', () => {
      console.log(`PICK ${JSON.stringify(pick)}`)
      server.close()
      server.closeAllConnections()
    })
  })
})

server.on('error', (error) => {
  console.error(error.code === 'EADDRINUSE' ? `Port ${port} is taken. Use --port with another number, and give the switcher the same port.` : error.message)
  process.exit(1)
})
server.listen(port, '127.0.0.1', () => console.log(`Waiting for a pick on port ${port}`))

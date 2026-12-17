import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const source = process.argv.includes('--source')
const vite = source ? await createServer({
  root: fileURLToPath(new URL('../', import.meta.url)),
  configFile: false, appType: 'custom', logLevel: 'silent',
  server: { middlewareMode: true },
}) : null

try {
  const { Avatar, getAvatarInitial } = vite
    ? await vite.ssrLoadModule('/src/atoms/avatar.tsx')
    : await import('../dist/atoms/avatar.js')
  for (const [name, initial] of [
    ['  мария', 'М'], ['👩‍💻 Поддержка', '👩‍💻'], ['🇦🇲 Ереван', '🇦🇲'],
    ['👍🏽 Team', '👍🏽'], ['e\u0301quipe', 'E\u0301'], ['  ', '?'], [null, '?'],
  ]) {
    assert.equal(getAvatarInitial(name), initial)
  }
  const render = props => renderToStaticMarkup(createElement(Avatar, props))
  assert.ok(render({ name: '👩‍💻 Поддержка' }).includes('>👩‍💻</span>'))
  assert.ok(render({ alt: '🇦🇲 Ереван' }).includes('>🇦🇲</span>'))
  assert.ok(render({ name: 'Тест', fallbackIcon: 'icon' }).includes('>icon</span>'))
  assert.ok(render({ name: 'Тест', fallback: 'custom', fallbackIcon: 'icon' }).includes('>custom</span>'))
  console.log(`Avatar ${source ? 'source' : 'dist'} checks passed`)
} finally {
  await vite?.close()
}

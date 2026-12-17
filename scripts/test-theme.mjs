import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from '@tailwindcss/node'
import { JSDOM } from 'jsdom'
import postcss from 'postcss'
import { createServer } from 'vite'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const mode = process.argv.includes('--dist') ? 'dist' : 'source'
const directory = mode === 'dist' ? 'dist' : 'src'
const vite = mode === 'source' ? await createServer({
  root, configFile: false, appType: 'custom', logLevel: 'silent',
  server: { middlewareMode: true },
}) : null

function relativeLuminance(color) {
  const rgb = /^rgb\((\d+), (\d+), (\d+)\)$/.exec(color)
  assert.ok(rgb, `Expected an opaque sRGB color, got ${color}`)
  const [red, green, blue] = rgb.slice(1).map(channel => {
    const value = Number(channel) / 255
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

function assertThemeContrast(styles, palette, badgeVariants) {
  const { window } = new JSDOM('<style></style><p class="bg-background text-destructive border border-input-border">Error</p>')
  const doc = window.document
  doc.querySelector('style').textContent = styles
  const badge = doc.body.appendChild(doc.createElement('span'))
  for (const dark of [false, true]) {
    doc.documentElement.classList.toggle('dark', dark)
    const { color, borderTopColor, backgroundColor } = window.getComputedStyle(doc.querySelector('p'))
    const background = relativeLuminance(backgroundColor)
    for (const [label, sample, minimum] of [['error text', color, 4.5], ['input border', borderTopColor, 3]]) {
      const foreground = relativeLuminance(sample)
      const ratio = (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05)
      assert.ok(ratio >= minimum, `${palette} ${dark ? 'dark' : 'light'} ${label} contrast ${ratio.toFixed(2)}:1 is below ${minimum}:1`)
    }
    for (const variant of ['default', 'destructive']) {
      badge.className = badgeVariants[variant]
      const sample = window.getComputedStyle(badge)
      const [low, high] = [sample.color, sample.backgroundColor].map(relativeLuminance).sort((a, b) => a - b)
      const ratio = (high + 0.05) / (low + 0.05)
      assert.ok(ratio >= 4.5, `${palette} ${dark ? 'dark' : 'light'} ${variant} badge contrast ${ratio.toFixed(2)}:1 is below 4.5:1`)
    }
  }
  window.close()
}

try {
  const { buttonVariantClasses } = vite
    ? await vite.ssrLoadModule('/src/atoms/button.tsx')
    : await import('../dist/atoms/button.js')
  const { badgeVariantClasses } = vite
    ? await vite.ssrLoadModule('/src/atoms/badge.tsx')
    : await import('../dist/atoms/badge.js')
  const classes = [
    ...buttonVariantClasses.destructive.split(' '),
    ...badgeVariantClasses.default.split(' '),
    ...badgeVariantClasses.destructive.split(' '),
    'bg-background', 'text-destructive', 'bg-destructive/10', 'text-destructive/90', 'border-destructive/30',
    'aria-invalid:border-destructive', 'border', 'border-input-border',
  ]

  for (const themed of [false, true]) {
    const compiler = await compile([
      '@import "tailwindcss";',
      `@import "./${directory}/tailwind.css";`,
      ...(themed ? [`@import "./${directory}/themes/senler.css";`] : []),
    ].join('\n'), { base: root, onDependency() {} })
    const styles = compiler.build(classes)
    assertThemeContrast(styles, themed ? 'Senler' : 'base', badgeVariantClasses)
    const css = postcss.parse(styles)
    const rules = []
    css.walkRules(rule => rules.push(rule))
    const backgrounds = rules.filter(rule => rule.selector === '.dark')
    const background = backgrounds.flatMap(rule => rule.nodes)
      .filter(node => node.type === 'decl' && node.prop === '--background').at(-1)
    assert.equal(background?.value, themed
      ? 'hsl(215 27.907% 16.863%)'
      : 'hsl(222.2 84% 4.9%)', 'The product palette must remain opt-in')

    for (const className of ['.bg-destructive', '.bg-destructive\\/10']) {
      const matching = rules.filter(rule => rule.selector.startsWith(className)
        && [undefined, ':'].includes(rule.selector[className.length]))
      assert.ok(matching.length > 0, `Missing ${className}`)
      for (const rule of matching) {
        assert.ok(!rule.selector.includes(':hover'), `${className} must not add hover behavior`)
      }
    }

    for (const [selector, property, variable] of [
      ['.text-destructive\\/90', 'color', '--destructive-text'],
      ['.border-destructive\\/30', 'border-color', '--destructive-border'],
      ['.aria-invalid\\:border-destructive', 'border-color', '--destructive-border'],
    ]) {
      const declarations = []
      for (const rule of rules.filter(rule => rule.selector.startsWith(selector))) {
        rule.walkDecls(property, declaration => declarations.push(declaration.value))
      }
      assert.ok(declarations.some(value => value.includes(`var(${variable})`)),
        `${selector} must use ${variable}, including state and opacity variants`)
    }

    assert.match(buttonVariantClasses.destructive, /(?:^|\s)hover:bg-destructive-hover\//)
    assert.match(badgeVariantClasses.default, /(?:^|\s)hover:bg-badge-primary-hover(?:\s|$)/)
    assert.match(badgeVariantClasses.destructive, /(?:^|\s)hover:bg-badge-destructive-hover(?:\s|$)/)
    assert.ok(rules.some(rule => rule.selector.includes('dark\\:hover\\:bg-destructive-hover')
      && rule.selector.includes(':hover')), 'The destructive button must retain its explicit dark hover')
  }

  if (mode === 'dist') {
    const standalone = readFileSync(resolve(root, 'dist/styles.css'), 'utf8')
    assert.match(standalone, /--destructive-text/)
    assert.match(standalone, /hover\\:bg-destructive-hover/)
    assert.doesNotMatch(standalone, /\.bg-destructive(?:\\\/10)?(?::[^{}]*)?:hover/)
  }
  console.log(`theme (${mode}): opt-in palette, static surfaces, explicit hover and semantic errors: ok`)
} finally {
  await vite?.close()
}

// Testes da base visual: cores, contraste e fontes.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'node-html-parser'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const css = read('../src/style.css')
const html = read('../index.html')

// Lê um token "--color-duck-nome: #RRGGBB;" (a 1ª definição é a do @theme).
const color = (name) => {
  const found = css.match(new RegExp(`--color-duck-${name}:\\s*(#[0-9A-Fa-f]{6})`))
  assert.ok(found, `falta o token --color-duck-${name}`)
  return found[1].toUpperCase()
}

// Fórmula de contraste da WCAG: compara o brilho de duas cores (de 1 a 21).
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a, b) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

test('os tokens têm as cores do design claro', () => {
  const expected = {
    bg: '#F2F0EA', card: '#FFFFFF', code: '#141414', ink: '#141414', muted: '#5E5B52',
    'on-dark': '#A9A69B', red: '#E0443A', 'red-text': '#C7362D', 'red-dark': '#E8554B', khaki: '#B5AD7E',
  }
  for (const [name, hex] of Object.entries(expected)) assert.equal(color(name), hex, name)
})

test('todo par de texto e fundo tem contraste de pelo menos 4.5:1', () => {
  const pairs = [
    ['ink', 'bg'], ['ink', 'card'], ['muted', 'bg'], ['muted', 'card'], ['soft', 'bg'],
    ['red-text', 'bg'], ['red-text', 'card'], ['card', 'red-text'],
    ['bg', 'code'], ['on-dark', 'code'], ['red-dark', 'code'], ['khaki', 'code'],
  ]
  for (const [text, background] of pairs) {
    const ratio = contrast(color(text), color(background))
    assert.ok(ratio >= 4.5, `${text} sobre ${background}: ${ratio.toFixed(2)}:1`)
  }
})

test('as fontes novas são carregadas e usadas', () => {
  assert.match(html, /fonts\.googleapis\.com\/css2\?[^"]*Space\+Grotesk/)
  assert.match(html, /fonts\.googleapis\.com\/css2\?[^"]*JetBrains\+Mono/)
  assert.match(css, /--font-sans:\s*"Space Grotesk"/)
  assert.doesNotMatch(html + css, /Plus[ +]Jakarta/)
})

test('fora dos blocos escuros não sobram classes brancas nem cáqui em texto', () => {
  const page = parse(html)
  page.querySelectorAll('.on-dark').forEach((block) => block.remove())
  for (const element of page.querySelectorAll('[class]')) {
    const classes = element.getAttribute('class')
    assert.doesNotMatch(classes, /(^|[\s:])(text|bg|border|from|via|to)-white\b/, classes)
    assert.doesNotMatch(classes, /(^|[\s:])text-duck-khaki/, classes)
  }
})

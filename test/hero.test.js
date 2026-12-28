import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { parse } from 'node-html-parser'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const html = read('index.html')
const css = read('src/style.css')
const main = read('src/main.js')
const page = parse(html)
const hero = page.querySelector('#inicio')
const clean = (text) => text.replace(/\s+/g, ' ').trim()

test('o topo mantém o título atual, com "propósito" circulado', () => {
  assert.equal(clean(hero.querySelector('h1').text), 'Sua ideia tem propósito. Nós a tornamos tecnologia.')
  const circled = hero.querySelector('h1 .circled')
  assert.equal(clean(circled.text), 'propósito')
  assert.equal(circled.querySelector('svg').getAttribute('aria-hidden'), 'true')
})

test('a lista de tecnologias saiu do topo', () => {
  assert.match(clean(hero.text), /sites · plataformas · sistemas web/i)
  assert.doesNotMatch(hero.text, /STACK|React|Next\.js|Node\.js|TypeScript|PostgreSQL/)
})

test('o GIF e a esfera saíram da página', () => {
  assert.doesNotMatch(html + main, /duck-animado|hero-sphere|initSphere/)
  assert.equal(hero.querySelector('canvas'), null)
})

test('o pato é um SVG leve, com texto alternativo', () => {
  const duck = hero.querySelector('.duck-float img')
  assert.equal(duck.getAttribute('src'), '/img/duck-mascote-topo.svg')
  assert.ok(duck.getAttribute('alt'))
  const file = new URL('../public/img/duck-mascote-topo.svg', import.meta.url)
  assert.ok(existsSync(file), 'falta public/img/duck-mascote-topo.svg')
  assert.ok(gzipSync(readFileSync(file)).length < 80_000, 'o pato passou de 80 KB comprimido')
})

test('a flutuação para quando a pessoa pede menos movimento', () => {
  assert.match(css, /\.duck-float\s*\{[^}]*animation:\s*duck-float/)
  const reduced = css.slice(css.lastIndexOf('prefers-reduced-motion'))
  assert.match(reduced, /\.duck-float[^{]*\{\s*animation:\s*none/)
})

test('os quatro cartões de 01 a 04 e os enfeites são só decoração', () => {
  const cards = hero.querySelectorAll('.hero-card')
  assert.deepEqual(cards.map((card) => clean(card.text)), ['01', '02', '03', '04'])
  for (const selector of ['.hero-cards', '.hero-curve', '.hero-mark']) {
    assert.equal(hero.querySelector(selector)?.getAttribute('aria-hidden'), 'true', selector)
  }
})

test('o botão de orçamento do cabeçalho é o vermelho', () => {
  const button = page.querySelector('header a.btn[data-wa]')
  assert.ok(button.classList.contains('btn-primary'))
})

test('toda imagem tem o atributo alt e o arquivo existe', () => {
  for (const img of page.querySelectorAll('img')) {
    assert.ok(img.hasAttribute('alt'), img.toString())
    const src = img.getAttribute('src')
    assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), `falta ${src}`)
  }
})

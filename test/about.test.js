import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'node-html-parser'

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const about = parse(html).querySelector('#sobre')
const clean = (text) => text.replace(/\s+/g, ' ').trim()

test('o "Sobre" tem título em duas partes, barra vermelha e o número 01 ao fundo', () => {
  const title = about.querySelector('h2.title-split')
  assert.equal(clean(title.text), 'Tecnologia com propósito, design com identidade.')
  assert.equal(clean(title.querySelector('.font-bold').text), 'Tecnologia com propósito,')
  assert.equal(clean(title.querySelector('.font-light').text), 'design com identidade.')
  assert.equal(about.querySelector('.title-bar').getAttribute('aria-hidden'), 'true')
  const mark = about.querySelector('.section-mark')
  assert.equal(clean(mark.text), '01')
  assert.equal(mark.getAttribute('aria-hidden'), 'true')
})

test('o "Sobre" mantém os textos atuais e não inventa cargos', () => {
  const text = clean(about.text)
  assert.ok(text.includes('Fundada em 2026 por Matheus Fernandes e seu irmão Marcos Fernandes'))
  for (const item of ['Soluções 100% personalizadas', 'Acompanhamento próximo', 'Foco em resultado']) {
    assert.ok(text.includes(item), item)
  }
  assert.deepEqual(about.querySelectorAll('h3').map((h) => clean(h.text)), ['Inovação', 'Tecnologia', 'Conexão'])
  assert.doesNotMatch(text, /Cofundador/)
})

test('as caixas do mapa são presas pelas bordas, para não cortar no celular', () => {
  const nodes = about.querySelectorAll('.arch-node')
  assert.equal(nodes.length, 4)
  for (const node of nodes) {
    assert.ok(node.classList.contains('left-0') || node.classList.contains('right-0'), clean(node.text))
    assert.ok(!node.classList.contains('-translate-1/2'), clean(node.text))
  }
})

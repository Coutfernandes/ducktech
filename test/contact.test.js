import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'node-html-parser'

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const page = parse(html)
const contact = page.querySelector('#contato')
const footer = page.querySelector('footer')
const clean = (text) => text.replace(/\s+/g, ' ').trim()

test('o contato tem título em duas partes, "ideia" circulada e o número 06', () => {
  const title = contact.querySelector('h2.title-split')
  assert.equal(clean(title.text), 'Sua próxima ideia merece sair do papel.')
  const circled = title.querySelector('.circled')
  assert.equal(clean(circled.text), 'ideia')
  assert.equal(circled.querySelector('svg').getAttribute('aria-hidden'), 'true')
  const mark = contact.querySelector('.section-mark')
  assert.equal(clean(mark.text), '06')
  assert.equal(mark.getAttribute('aria-hidden'), 'true')
})

test('o contato mantém os botões e o número', () => {
  const links = contact.querySelectorAll('a[data-wa]')
  assert.deepEqual(links.map((a) => clean(a.text)), [
    'Começar um projeto', 'Falar com a equipe', 'contato: (92) 99190-2330',
  ])
})

test('o rodapé é escuro e mantém os textos atuais', () => {
  assert.ok(footer.classList.contains('on-dark'))
  assert.ok(footer.classList.contains('bg-duck-code'))
  assert.deepEqual(footer.querySelectorAll('h2').map((h) => clean(h.text)), ['NAVEGAÇÃO', 'SERVIÇOS', 'CONTATO'])
  assert.ok(clean(footer.text).includes('(92) 99190-2330'))
})

test('nada de conteúdo novo ainda não confirmado', () => {
  assert.doesNotMatch(clean(contact.text + footer.text), /@duck|Manaus|Por onde começo/)
})

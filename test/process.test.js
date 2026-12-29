import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'node-html-parser'

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const section = parse(html).querySelector('#como-funciona')
const clean = (text) => text.replace(/\s+/g, ' ').trim()

test('"Como funciona" tem título em duas partes, o número 05 e a curva decorativa', () => {
  assert.equal(clean(section.querySelector('h2.title-split').text), 'Do briefing ao lançamento, com você em cada etapa.')
  assert.equal(section.querySelector('.title-bar').getAttribute('aria-hidden'), 'true')
  const mark = section.querySelector('.section-mark')
  assert.equal(clean(mark.text), '05')
  assert.equal(mark.getAttribute('aria-hidden'), 'true')
  assert.equal(section.querySelector('.process-curve').getAttribute('aria-hidden'), 'true')
})

test('as três etapas continuam numa lista ordenada, em cartões', () => {
  const steps = section.querySelectorAll('ol > li.step')
  assert.deepEqual(steps.map((step) => clean(step.querySelector('h3').text)), [
    'Briefing e descoberta', 'Design e desenvolvimento', 'Entrega e suporte',
  ])
  for (const step of steps) assert.ok(step.classList.contains('card-border'))
})

test('o botão "Começar um projeto" abre o WhatsApp com a mensagem combinada', () => {
  const button = section.querySelector('a.btn[data-wa]')
  assert.ok(button, 'botão não encontrado')
  assert.equal(clean(button.text), 'Começar um projeto')
  assert.equal(button.getAttribute('data-wa'), 'Olá, equipe Duck Tech! Gostaria de começar um projeto com vocês.')
  assert.equal(button.getAttribute('target'), '_blank')
  assert.equal(button.getAttribute('rel'), 'noopener')
})

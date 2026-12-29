import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'node-html-parser'

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const section = parse(html).querySelector('#sistemas')
const clean = (text) => text.replace(/\s+/g, ' ').trim()
const cards = section.querySelectorAll('article')

test('"Sistemas" tem título em duas partes e o número 02 ao fundo', () => {
  assert.equal(clean(section.querySelector('h2.title-split').text), 'Sistemas desenvolvidos para a sua operação.')
  assert.equal(section.querySelector('.title-bar').getAttribute('aria-hidden'), 'true')
  const mark = section.querySelector('.section-mark')
  assert.equal(clean(mark.text), '02')
  assert.equal(mark.getAttribute('aria-hidden'), 'true')
})

test('os três cartões mantêm os textos atuais, sem selos novos', () => {
  assert.deepEqual(cards.map((card) => [
    clean(card.querySelector('h3').text),
    clean(card.querySelector('p').text),
    card.querySelectorAll('li').map((li) => clean(li.text)),
  ]), [
    ['Sistemas de PDV', 'Frente de caixa e gestão comercial', ['Estacionamento', 'Supermercado', 'Farmácia', 'Restaurante', 'Posto de Gasolina']],
    ['Sistemas Web', 'Gestão especializada em nuvem', ['Clínica Médica', 'Clínica de Odontologia', 'Clínica de Pets']],
    ['Landing Pages', 'Páginas de alta conversão e divulgação', ['Eventos', 'Shows', 'Palestras', 'Portfólio', 'Seminários']],
  ])
  assert.doesNotMatch(section.text, /destaque/i)
})

test('cada cartão tem uma telinha decorativa escura, sem texto', () => {
  for (const card of cards) {
    const mock = card.querySelector('.mock')
    assert.equal(mock?.getAttribute('aria-hidden'), 'true')
    assert.ok(mock.classList.contains('on-dark'))
    assert.equal(clean(mock.text), '')
  }
})

test('só o cartão do meio é o destaque, com o botão vermelho', () => {
  assert.deepEqual(cards.map((card) => card.classList.contains('card-featured')), [false, true, false])
  assert.deepEqual(cards.map((card) => card.querySelector('a.btn').classList.contains('btn-primary')), [false, true, false])
})

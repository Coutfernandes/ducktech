import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'node-html-parser'

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const section = parse(html).querySelector('#diferenciais')
const clean = (text) => text.replace(/\s+/g, ' ').trim()

test('o bloco "Nosso compromisso" não existe', () => {
  assert.doesNotMatch(html, /nosso compromisso/i)
  assert.doesNotMatch(clean(section.text), /parceria que acompanha/)
})

test('"Diferenciais" tem título em duas partes e o número 04 ao fundo', () => {
  assert.equal(clean(section.querySelector('h2.title-split').text), 'Por que escolher a Duck Tech?')
  assert.equal(section.querySelector('.title-bar').getAttribute('aria-hidden'), 'true')
  const mark = section.querySelector('.section-mark')
  assert.equal(clean(mark.text), '04')
  assert.equal(mark.getAttribute('aria-hidden'), 'true')
})

test('a faixa é escura e tem a onda decorativa no topo', () => {
  assert.equal(section.querySelector('.wave').getAttribute('aria-hidden'), 'true')
  assert.ok(section.querySelector('.on-dark h2'))
  assert.equal(section.querySelectorAll('.on-dark article').length, 4)
})

test('os quatro diferenciais mantêm os textos atuais', () => {
  const rows = section.querySelectorAll('article')
  assert.deepEqual(rows.map((row) => [clean(row.querySelector('h3').text), clean(row.querySelector('p').text)]), [
    ['Design sob medida', 'Cada projeto é único. Criamos interfaces com personalidade, alinhadas à identidade da sua marca — sem templates genéricos.'],
    ['Performance e escalabilidade', 'Código otimizado, boas práticas e arquitetura preparada para crescer junto com o seu negócio.'],
    ['Comunicação direta', 'Você fala direto com quem desenvolve. Processo transparente, prazos claros e acompanhamento em cada etapa.'],
    ['Suporte contínuo', 'Não abandonamos o projeto após o lançamento. Acompanhamento técnico e evolução constante da sua aplicação.'],
  ])
})

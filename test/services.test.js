import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'node-html-parser'

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const section = parse(html).querySelector('#servicos')
const clean = (text) => text.replace(/\s+/g, ' ').trim()
const cards = section.querySelectorAll('article')

test('"Serviços" tem o título atual em duas partes e o número 03 ao fundo', () => {
  assert.equal(clean(section.querySelector('h2.title-split').text), 'Transformamos necessidades em soluções digitais.')
  assert.equal(section.querySelector('.title-bar').getAttribute('aria-hidden'), 'true')
  const mark = section.querySelector('.section-mark')
  assert.equal(clean(mark.text), '03')
  assert.equal(mark.getAttribute('aria-hidden'), 'true')
})

test('os quatro serviços mantêm os textos atuais', () => {
  assert.deepEqual(cards.map((card) => [
    clean(card.querySelector('h3').text),
    card.querySelectorAll('li').map((li) => clean(li.text)),
  ]), [
    ['Sites institucionais e Landing Pages', ['Institucional', 'Landing Page', 'SEO']],
    ['Plataformas Web e SaaS', ['SaaS', 'Dashboard', 'API']],
    ['Sistemas Web Personalizados', ['Sob medida', 'Automação', 'Gestão']],
    ['Manutenção e Suporte', ['Suporte', 'Atualizações', 'Monitoramento']],
  ])
  assert.deepEqual(cards.map((card) => clean(card.querySelector('p').text)), [
    'Desenvolvimento de sites profissionais e páginas estratégicas para apresentar marcas, produtos e serviços com clareza e impacto.',
    'Criação de plataformas digitais e aplicações web escaláveis para diferentes modelos de negócio, com arquitetura pensada para crescer.',
    'Sistemas desenvolvidos sob medida para otimizar processos, organizar informações e facilitar a gestão do seu negócio.',
    'Acompanhamento técnico, atualizações, melhorias e manutenção contínua de aplicações web para manter tudo funcionando.',
  ])
})

test('cada cartão tem número de 01 a 04 e um bloco escuro decorativo', () => {
  assert.deepEqual(cards.map((card) => clean(card.querySelector('.card-number').text)), ['01', '02', '03', '04'])
  for (const card of cards) {
    const art = card.querySelector('.card-art')
    assert.equal(art?.getAttribute('aria-hidden'), 'true')
    assert.ok(art.classList.contains('on-dark'))
  }
})

test('cada "Saber mais" diz sobre o quê, para o leitor de tela', () => {
  for (const card of cards) {
    assert.match(clean(card.querySelector('a.more-link .sr-only').text), /^sobre /)
  }
})

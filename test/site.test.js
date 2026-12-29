// Testes da página: leem os arquivos como texto, sem abrir navegador.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'node-html-parser'

const WHATSAPP = '5592991902330'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const page = parse(read('../index.html'))
const whatsappLinks = page.querySelectorAll('a').filter((a) =>
  a.hasAttribute('data-wa') || /wa\.me|whatsapp/.test(a.getAttribute('href') ?? ''))

test('todo link interno aponta para um id que existe', () => {
  const links = page.querySelectorAll('a[href^="#"]')
  assert.ok(links.length > 0, 'nenhum link interno encontrado')
  for (const link of links) {
    const href = link.getAttribute('href')
    assert.ok(page.getElementById(href.slice(1)), `${href} não existe na página`)
  }
})

test('todo link do WhatsApp usa o número certo e abre em nova aba com noopener', () => {
  assert.ok(whatsappLinks.length > 0, 'nenhum link do WhatsApp encontrado')
  for (const link of whatsappLinks) {
    const where = link.toString().slice(0, 120)
    assert.match(link.getAttribute('href'), new RegExp(`^https://wa\\.me/${WHATSAPP}($|\\?)`), where)
    assert.equal(link.getAttribute('target'), '_blank', where)
    assert.ok((link.getAttribute('rel') ?? '').split(/\s+/).includes('noopener'), where)
  }
})

// O main.js reescreve o href de cada botão, então o número dele também precisa ser conferido.
test('o main.js monta os links com o mesmo número', () => {
  assert.ok(read('../src/main.js').includes(`const WHATSAPP = '${WHATSAPP}'`))
})

test('as mensagens prontas continuam as mesmas', () => {
  const messages = [...new Set(whatsappLinks.map((a) => a.getAttribute('data-wa')))].sort()
  const prefix = 'Olá, equipe Duck Tech! '
  const expected = [
    'Gostaria de solicitar um orçamento.',
    'Vim pelo site e gostaria de solicitar um orçamento para o meu projeto.',
    'Gostaria de solicitar uma demonstração dos Sistemas de PDV.',
    'Gostaria de solicitar uma demonstração dos Sistemas Web.',
    'Gostaria de solicitar uma demonstração das Landing Pages.',
    'Gostaria de saber mais sobre sites institucionais e landing pages.',
    'Gostaria de saber mais sobre plataformas web e SaaS.',
    'Gostaria de saber mais sobre sistemas web personalizados.',
    'Gostaria de saber mais sobre manutenção e suporte.',
    'Tenho uma ideia e gostaria de começar um projeto.',
    'Gostaria de falar com a equipe.',
    'Gostaria de começar um projeto com vocês.',
  ].map((text) => prefix + text).sort()
  assert.deepEqual(messages, expected)
})

test('"Conhecer nossos serviços" rola até #servicos, sem abrir o WhatsApp nem nova aba', () => {
  const button = page.querySelectorAll('a').find((a) => a.text.trim() === 'Conhecer nossos serviços')
  assert.ok(button, 'botão não encontrado')
  assert.equal(button.getAttribute('href'), '#servicos')
  assert.equal(button.getAttribute('target'), undefined)
  assert.equal(button.getAttribute('data-wa'), undefined)
})

test('o rodapé tem todos os links do menu principal', () => {
  const hrefs = (selector) => page.querySelectorAll(selector).map((a) => a.getAttribute('href'))
  const menu = hrefs('header a.nav-link')
  const footer = hrefs('footer nav a')
  assert.ok(menu.length > 0, 'menu não encontrado')
  for (const href of menu) assert.ok(footer.includes(href), `falta ${href} no rodapé`)
})

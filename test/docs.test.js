// Testes da documentação: o que ela cita precisa existir de verdade.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { parse } from 'node-html-parser'

const root = new URL('../', import.meta.url)
const read = (path) => readFileSync(new URL(path, root), 'utf8')
const exists = (path) => existsSync(new URL(path, root))
const PROTOTYPE = 'docs/prototipo-site-claro.html'

test('o protótipo claro abre com todas as suas imagens', () => {
  assert.ok(exists(PROTOTYPE), `${PROTOTYPE} não existe`)
  const images = parse(read(PROTOTYPE)).querySelectorAll('img')
  assert.ok(images.length > 0, 'o protótipo não tem imagens')
  for (const image of images) {
    const src = image.getAttribute('src')
    assert.ok(exists(`docs/${src}`), `falta docs/${src}`)
  }
})

test('o CLAUDE.md aponta para o protótipo claro e só cita arquivos de docs/ que existem', () => {
  const guide = read('CLAUDE.md')
  assert.ok(guide.includes(PROTOTYPE), `o CLAUDE.md não cita ${PROTOTYPE}`)
  for (const [path] of guide.matchAll(/docs\/[\w.-]+\.\w+/g)) {
    assert.ok(exists(path), `o CLAUDE.md cita ${path}, que não existe`)
  }
})

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const workflows = read('.github/workflows/ci.yml') + read('.github/workflows/deploy.yml')

// Versões maiores que rodam em Node 24. As anteriores usam Node 20, já descontinuado.
const minimum = {
  checkout: 7,
  'setup-node': 7,
  'configure-pages': 6,
  'upload-pages-artifact': 5,
  'deploy-pages': 5,
}

test('as GitHub Actions estão em versões atuais', () => {
  const used = [...workflows.matchAll(/uses:\s*actions\/([a-z-]+)@v(\d+)/g)]
  assert.deepEqual([...new Set(used.map((m) => m[1]))].sort(), Object.keys(minimum).sort())
  for (const [, name, version] of used) {
    assert.ok(Number(version) >= minimum[name], `actions/${name}@v${version} é antiga`)
  }
})

test('o CLAUDE.md registra as diferenças em relação ao protótipo', () => {
  const doc = read('CLAUDE.md')
  assert.match(doc, /## Diferenças em relação ao protótipo/)
  assert.doesNotMatch(doc, /\*\*Em andamento:\*\*/)
})

/*!
 *  rubygana
 *
 *  MIT License
 *  © 2026 Hiroya Kubo
 */

'use strict'

const assert = require('node:assert/strict')
const {spawnSync} = require('node:child_process')

const result = spawnSync('npm', ['pack', '--dry-run', '--json'], {
  encoding: 'utf8',
})
assert.equal(result.status, 0, result.stderr)

const report = JSON.parse(result.stdout)[0]
const files = report.files.map(file => file.path)
const required = [
  'CHANGELOG.md',
  'LICENSE',
  'README.md',
  'SOURCES.md',
  'THIRD_PARTY_NOTICES.md',
  'bin/rubygana.js',
  'data/mext-h29-kanji.json',
  'lib/index.js',
  'package.json',
]

for (const path of required) {
  assert.ok(files.includes(path), `${path}がnpmパッケージに含まれていません`)
}

const unexpected = files.filter(path =>
  path.startsWith('scripts/') ||
  path.startsWith('test/') ||
  path === 'lib/test-cheerio.js',
)
assert.deepEqual(unexpected, [], `開発用ファイルがnpmパッケージに含まれています: ${unexpected.join(', ')}`)

const executable = report.files.find(file => file.path === 'bin/rubygana.js')
assert.equal(executable.mode, 0o755, 'bin/rubygana.jsに実行権限がありません')

console.log(`Checked ${files.length} files in ${report.id}.`)

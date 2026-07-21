'use strict'

const assert = require('node:assert/strict')
const path = require('node:path')
const {spawnSync} = require('node:child_process')
const test = require('node:test')

const cli = path.join(__dirname, '../bin/rubygana.js')

test('現行配当表に従って第4学年の語へルビを付ける', () => {
  const grade3 = run(['--html', '--grade', '3', '--use-rp'], '<!DOCTYPE html><html><body><p>茨城</p><pre>熊本</pre></body></html>')
  assert.match(grade3, /<ruby><rb>茨城<\/rb><rp>\(<\/rp><rt>いばらき<\/rt>/)
  assert.match(grade3, /<pre>熊本<\/pre>/)

  const grade4 = run(['--html', '--grade', '4', '--use-rp'], '<!DOCTYPE html><html><body><p>茨城</p></body></html>')
  assert.doesNotMatch(grade4, /<ruby>/)
})

test('明示した読みをHTMLへ適用する', () => {
  const html = run(['--html', '--grade', '3', '--ruby', '竜宮城:りゅうぐうじょう'], '<!DOCTYPE html><html><body><p>竜宮城</p></body></html>')
  assert.match(html, /<rt>りゅうぐうじょう<\/rt>/)
})

test('現行markedでMarkdownをHTMLへ変換する', () => {
  const html = run(['--md-html'], '# 見出し\n\n本文')
  assert.match(html, /<h1>見出し<\/h1>/)
  assert.match(html, /<p>本文<\/p>/)
})

function run(arguments_, input) {
  const result = spawnSync(process.execPath, [cli, ...arguments_], {
    input,
    encoding: 'utf8',
  })
  assert.equal(result.status, 0, result.stderr)
  return result.stdout
}

'use strict'

const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {spawnSync} = require('node:child_process')
const test = require('node:test')
const cheerio = require('cheerio')

const repositoryRoot = path.join(__dirname, '..')
const cli = path.join(repositoryRoot, 'bin/rubygana.js')
const docsPath = path.join(repositoryRoot, 'docs/index.html')

test('READMEとHTML版ドキュメントが同期している', () => {
  const result = spawnSync(process.execPath, [cli, '--readme-html'], {
    cwd: repositoryRoot,
    encoding: 'utf8',
  })
  assert.equal(result.status, 0, result.stderr)
  assert.equal(result.stdout, fs.readFileSync(docsPath, 'utf8'))
})

test('HTML版ドキュメントに見出しID、メタ情報、有効なリンクがある', () => {
  const html = fs.readFileSync(docsPath, 'utf8')
  const $ = cheerio.load(html)

  assert.equal($('html').attr('lang'), 'ja')
  assert.equal($('meta[name="viewport"]').attr('content'), 'width=device-width, initial-scale=1')
  assert.ok($('meta[name="description"]').attr('content'))
  assert.equal($('nav[aria-label] input[type="checkbox"]').length, 9)

  const style = $('style').first().text()
  assert.match(style, /body\s*{[^}]*max-width:\s*72rem/s)
  assert.match(style, /pre\s*{[^}]*max-width:\s*100%[^}]*overflow-x:\s*auto/s)
  assert.match(style, /nav#rubygana学年選択\s*{[^}]*flex-wrap:\s*wrap/s)

  const ids = $('h1, h2, h3, h4, h5, h6').map((index, element) => $(element).attr('id')).get()
  assert.ok(ids.length > 0)
  assert.ok(ids.every(Boolean))
  assert.equal(new Set(ids).size, ids.length)

  $('a[href], img[src]').each((index, element) => {
    const attribute = element.tagName === 'a' ? 'href' : 'src'
    const value = $(element).attr(attribute)
    if (value && !/^(?:[a-z][a-z\d+.-]*:|#|\/)/i.test(value)) {
      assert.ok(fs.existsSync(path.resolve(path.dirname(docsPath), value)), `${value}が存在しません`)
    }
  })

  $('rt, rp').remove()
  const text = $('body').text()
  assert.match(text, /Node\.js 22以降/)
  assert.match(text, /平成29年告示/)
  assert.doesNotMatch(text, /Node\.js 20\.18\.1以上/)
  assert.doesNotMatch(text, /rubygana 0\.8\.1/)
})

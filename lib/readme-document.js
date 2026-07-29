/*!
 *  rubygana
 *
 *  MIT License
 *  © 2026 Hiroya Kubo
 */

'use strict'

const {文字参照を文字に} = require('./func')

const css = `
* {
  box-sizing: border-box;
}
html {
  overflow-wrap: anywhere;
}
body {
  max-width: 72rem;
  margin: 0 auto;
  padding: 1rem;
  font-size: clamp(1rem, 1vw + 0.75rem, 1.8rem);
  line-height: 1.7;
}
nav#rubygana学年選択 {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 1rem;
  align-items: center;
}
nav#rubygana学年選択 label {
  white-space: nowrap;
}
pre {
  max-width: 100%;
  overflow-x: auto;
  padding: 0.75rem;
  background-color: #eeeeee;
}
code {
  background-color: #eeeeee;
}
pre code {
  overflow-wrap: normal;
  background-color: transparent;
}
img {
  max-width: 100%;
  height: auto;
}
table {
  display: block;
  max-width: 100%;
  overflow-x: auto;
}
`

function prepare(HTML) {
  const cheerio = require('cheerio')
  const $ = cheerio.load(HTML)

  $('html').attr('lang', 'ja')
  $('head').prepend('\n<!-- Generated from README.md by pnpm docs:build. -->\n')
  $('meta[charset]').after(
    '\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<meta name="description" content="漢字へ学年別にルビを付けるCLI、rubyganaのドキュメント。">\n',
  )

  const usedIds = new Set()
  $('h1, h2, h3, h4, h5, h6').each((index, element) => {
    const base = slug($(element).text()) || `section-${index + 1}`
    let id = base
    let suffix = 2
    while (usedIds.has(id)) {
      id = `${base}-${suffix}`
      suffix += 1
    }
    usedIds.add(id)
    $(element).attr('id', id)
  })

  $('a[href], img[src]').each((index, element) => {
    const attribute = element.tagName === 'a' ? 'href' : 'src'
    const value = $(element).attr(attribute)
    if (value && !/^(?:[a-z][a-z\d+.-]*:|#|\/)/i.test(value)) {
      $(element).attr(attribute, `../${value.replace(/^\.\//, '')}`)
    }
  })

  return 文字参照を文字に($.html())
}

function slug(value) {
  return value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^\p{Letter}\p{Number}\p{Mark}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
}

prepare.css = css
prepare.normalize = HTML => HTML.replace(/[ \t]+$/gm, '')

module.exports = prepare

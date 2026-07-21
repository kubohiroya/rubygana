'use strict'

const assert = require('node:assert/strict')
const test = require('node:test')

const parseOptions = require('../lib/cli/option-parser')
const definitions = require('../lib/options')

test('短縮オプションの連結と複数のruby指定を解析する', () => {
  const options = parseOptions(definitions, ['-HKCy', '-g', '3', '-r', '竜宮城:りゅうぐうじょう', '-r', '紙芝居:かみしばい'])

  assert.deepEqual(options.html, [true])
  assert.deepEqual(options.katakana, [true])
  assert.deepEqual(options.comment, [true])
  assert.deepEqual(options.only_body, [true])
  assert.deepEqual(options.grade, ['3'])
  assert.deepEqual(options.ruby, ['竜宮城:りゅうぐうじょう', '紙芝居:かみしばい'])
})

test('未知オプションと排他的オプションを報告する', () => {
  const options = parseOptions(definitions, ['--html', '--text', '--unknown'])

  assert.deepEqual(options.不明, ['--unknown'])
  assert.ok(options.排他的.some(group => group.includes('--html') && group.includes('--text')))
})

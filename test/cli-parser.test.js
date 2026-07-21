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

test('曖昧なオプションは候補の値として後続引数を消費しない', () => {
  const options = parseOptions(definitions, ['--r', 'value'])

  assert.ok(options.曖昧.some(group => group[0] === '--r'))
  assert.equal(options.ruby, undefined)
  assert.deepEqual(options.オペランド, ['value'])
})

test('不正な短縮オプション連結は途中まで適用しない', () => {
  const options = parseOptions(definitions, ['-Hx'])

  assert.equal(options.html, undefined)
  assert.deepEqual(options.不明, ['-Hx'])
})

test('特殊なプロパティ名を安全に格納する', () => {
  const options = parseOptions({引数なし: [['constructor']], 排他的: []}, ['constructor'])

  assert.equal(Object.getPrototypeOf(options), null)
  assert.deepEqual(options.constructor, [true])
})

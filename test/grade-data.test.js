'use strict'

const assert = require('node:assert/strict')
const test = require('node:test')

const gradeLists = require('../lib/学年別漢字')

test('平成29年告示の学年別字数と常用漢字総数を満たす', () => {
  assert.deepEqual(gradeLists.slice(0, 6).map(list => [...list].length), [80, 160, 200, 202, 193, 191])
  assert.equal([...gradeLists.slice(0, 6).join('')].length, 1026)
  assert.equal([...gradeLists[6]].length, 1110)

  const allJoyo = gradeLists.join('')
  assert.equal(new Set(allJoyo).size, 2136)
})

test('追加漢字と配当学年の移動を反映する', () => {
  const metadata = gradeLists.metadata
  const changes = metadata.changesFromMextH20

  for (const character of changes.newGrade4 + changes.grade5To4 + changes.grade6To4) {
    assert.ok(gradeLists[3].includes(character), `${character} should be in grade 4`)
  }
  for (const character of changes.grade4To5) {
    assert.ok(gradeLists[4].includes(character), `${character} should be in grade 5`)
    assert.ok(!gradeLists[3].includes(character), `${character} should not remain in grade 4`)
  }
  for (const character of changes.grade4To6 + changes.grade5To6) {
    assert.ok(gradeLists[5].includes(character), `${character} should be in grade 6`)
  }
  for (const character of changes.newGrade4) {
    assert.ok(!gradeLists[6].includes(character), `${character} should not remain outside the elementary list`)
  }
})

test('データ出典の識別子と期待値を公開する', () => {
  assert.equal(gradeLists.metadata.id, 'mext-h29')
  assert.deepEqual(gradeLists.metadata.expectedGradeCounts, [80, 160, 200, 202, 193, 191])
  assert.match(gradeLists.metadata.sourceUrl, /^https:\/\/www\.mext\.go\.jp\//)
})

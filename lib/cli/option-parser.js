'use strict'

const DEFAULTS = {
  引数あり: [],
  引数なし: [['-d', '--debug'], ['-h', '--help'], ['-v', '--verbose'], ['-V', '--version']],
  引数省略可: [],
  排他的: [['--help', '--version']],
}

module.exports = (configuration = {}, argv = process.argv.slice(2)) => {
  const definitions = [
    ...records(configuration.引数あり ?? DEFAULTS.引数あり, 'required'),
    ...records(configuration.引数なし ?? DEFAULTS.引数なし, 'boolean'),
    ...records(configuration.引数省略可 ?? DEFAULTS.引数省略可, 'optional'),
  ]
  const exclusive = configuration.排他的 ?? DEFAULTS.排他的
  const result = Object.create(null)
  let operandsOnly = false

  const store = (key, value) => {
    if (!result[key]) result[key] = []
    result[key].push(value)
  }

  const consume = (record, index, allowOptionalValue = true) => {
    if (record.kind === 'boolean') {
      store(record.property, true)
      return 0
    }

    const next = argv[index + 1]
    if (record.kind === 'required') {
      if (next === undefined) {
        store('引数必須', record.name)
        store(record.property, undefined)
        return 0
      }
      store(record.property, next)
      return 1
    }

    if (allowOptionalValue && next !== undefined && !next.startsWith('-')) {
      store(record.property, next)
      return 1
    }
    store('引数省略', record.name)
    store(record.property, true)
    return 0
  }

  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index]
    if (operandsOnly) {
      store('オペランド', token)
      continue
    }
    if (token === '--') {
      operandsOnly = true
      result.オペランド希望 = true
      continue
    }
    if (token === '-') {
      store('標準入力希望', true)
      continue
    }

    const exact = definitions.find(record => record.aliases.includes(token))
    if (!exact && /^-[^-].{1,}$/.test(token)) {
      const aliases = [...token.slice(1)]
      const combinedRecords = aliases.map(alias => definitions.find(item => item.aliases.includes(`-${alias}`)))
      const validCombination = combinedRecords.every((record, aliasIndex) => {
        const last = aliasIndex === combinedRecords.length - 1
        return record && (record.kind !== 'required' || last)
      })
      if (validCombination) {
        for (let aliasIndex = 0; aliasIndex < combinedRecords.length; aliasIndex += 1) {
          const last = aliasIndex === combinedRecords.length - 1
          index += consume(combinedRecords[aliasIndex], index, last)
        }
        continue
      }
    }

    const resolution = resolveOption(token, definitions)
    if (resolution.ambiguous) {
      store('曖昧', [token, ...resolution.ambiguous])
      continue
    }
    if (resolution.record) {
      index += consume(resolution.record, index)
      continue
    }
    if (token.startsWith('-')) {
      store('不明', token)
      continue
    }
    store('オペランド', token)
  }

  for (const group of exclusive) {
    const used = []
    for (const alias of group) {
      const record = definitions.find(item => item.aliases.includes(alias))
      if (record && result[record.property] && !used.includes(record.name)) used.push(record.name)
    }
    if (used.length >= 2) store('排他的', used)
  }

  for (const record of definitions) {
    if (!result[record.property]) store('未指定', record.name)
  }
  return result
}

function records(groups, kind) {
  return groups.map(group => {
    const aliases = Array.isArray(group) ? group : [group]
    const name = aliases.reduce((longest, alias) => alias.length > longest.length ? alias : longest, '')
    return {
      aliases,
      kind,
      name,
      property: name.replace(/-/g, '_').replace(/^_+/, ''),
    }
  })
}

function resolveOption(token, definitions) {
  const exact = definitions.find(record => record.aliases.includes(token))
  if (exact) return {record: exact}
  if (!token.startsWith('--')) return {}

  const matches = definitions.filter(record => record.aliases.some(alias => alias.startsWith(token)))
  if (matches.length === 0) return {}
  const aliases = matches.map(record => record.aliases.find(alias => alias.startsWith(token)))
  return {
    record: matches[0],
    ambiguous: matches.length > 1 ? aliases : undefined,
  }
}

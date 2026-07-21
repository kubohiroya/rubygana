'use strict'

const {readdirSync} = require('node:fs')
const path = require('node:path')
const {spawnSync} = require('node:child_process')

const root = path.join(__dirname, '..')
const directories = ['bin', 'lib', 'scripts', 'test']
const files = directories.flatMap(directory => findJavaScript(path.join(root, directory)))

for (const file of files) {
  const result = spawnSync(process.execPath, ['--check', file], {stdio: 'inherit'})
  if (result.status !== 0) process.exit(result.status ?? 1)
}

console.log(`Checked JavaScript syntax in ${files.length} files.`)

function findJavaScript(directory) {
  return readdirSync(directory, {withFileTypes: true}).flatMap(entry => {
    const entryPath = path.join(directory, entry.name)
    if (entry.isDirectory()) return findJavaScript(entryPath)
    return entry.isFile() && entry.name.endsWith('.js') ? [entryPath] : []
  })
}

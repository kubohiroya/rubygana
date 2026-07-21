'use strict'

module.exports = callback => new Promise(resolve => {
  const result = {status: true, data: ''}
  if (process.stdin.isTTY) {
    result.status = false
    resolve(result)
    return
  }

  process.stdin.resume()
  process.stdin.setEncoding('utf8')
  process.stdin.on('data', data => {
    if (typeof callback === 'function') callback(data)
    result.data += data
  }).on('end', () => {
    if (!result.data) result.status = null
    resolve(result)
  })
})

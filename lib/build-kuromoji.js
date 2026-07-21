const kuromoji = require('kuromoji')
const path = require('node:path')

module.exports = debug => {
  return new Promise((resolve, reject) => {
    if (debug) console.time('#### ビルド時間')
    kuromoji.builder({
      dicPath: path.join(path.dirname(require.resolve('kuromoji/package.json')), 'dict')
    }).build(function(err, _tokenizer) {
      if (err) {
        console.error('エラー: kuromojiのビルド失敗')
        return reject(err)
      }
      if (debug) {console.timeEnd('#### ビルド時間'); console.log()}
      resolve(_tokenizer)
    })
  })
}

# Third-party notices

rubyganaは次の実行時依存ライブラリを利用します。各パッケージの配布物に含まれるライセンス本文とNOTICEが正式な条件です。

| パッケージ | バージョン | ライセンス |
|---|---:|---|
| cheerio | 1.2.0 | MIT |
| marked | 15.0.12 | MIT |
| kuromoji | 0.1.2 | Apache License 2.0 |

`marked`はCommonJSの`require()`を提供する最終majorである15系に固定しています。16系以降へ更新する際は、rubygana自体のES Modules移行が必要です。

kuromojiには`mecab-ipadic-2.7.0-20070801`由来の辞書データが含まれます。再配布時は、kuromojiパッケージに含まれる`NOTICE.md`、`LICENSE-2.0.txt`および辞書の著作権表示・免責条項を保持してください。

旧版で利用していた`imay-cli-nodejs`のGit依存は0.9.0で削除し、CLI引数処理をこのリポジトリ内で実装しました。

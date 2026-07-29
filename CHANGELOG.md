# 変更履歴

このファイルには、[`big-stream/rubygana`](https://github.com/big-stream/rubygana)からフォークした後の主な変更を記録します。

フォークの基点は上流の`v0.8.1`（`d5c3c4f`）です。

## 未リリース

現時点で記録済みの変更はありません。

## 0.9.0 - 2026-07-29

このフォークでの最初の正式リリースです。

### 追加

- 小学校学習指導要領（平成29年告示）の学年別漢字配当表との差分データ
- 漢字データの出典と加工内容を記録する`SOURCES.md`
- 依存ライブラリと辞書のライセンスを記録する`THIRD_PARTY_NOTICES.md`
- 学年別漢字データ、CLIオプション解析、CLI統合動作の自動テスト
- Node.js 22および24で実行するGitHub Actions CI
- npm依存関係を監視するDependabot設定
- JavaScriptファイルの構文を検証する`pnpm lint`
- `README.md`から`docs/index.html`を再生成する`pnpm docs:build`
- READMEとHTML版ドキュメントの同期、見出しID、リンク、メタ情報を検証する自動テスト

### 変更

- 学年別漢字配当表を平成20年告示から平成29年告示へ更新
  - 第1学年80字、第2学年160字、第3学年200字、第4学年202字、第5学年193字、第6学年191字、合計1,026字
- パッケージ名を`@kubohiroya/rubygana`へ変更
- パッケージ管理をpnpmへ移行し、ロックファイルを追加
- Node.jsの最低バージョンを22へ更新
- cheerioを1.2.0、markedを15.0.12、kuromojiを0.1.2へ固定
- kuromoji辞書をpnpmの依存配置からも解決できるよう変更
- CLIのバージョン表示を`package.json`から取得するよう変更
- フォーク元、データ出典、依存ライセンス、保守者をREADMEへ追記
- READMEへフォーク固有の変更点、対応環境、`--`を使うファイル指定、開発・検証手順を追記
- HTML版ドキュメントをREADMEの現行内容へ更新し、モバイル表示と学年切り替えのアクセシビリティを改善

### 削除

- `imay-cli-nodejs`へのGit依存

### 修正

- CLIオプション解析と標準入力処理をリポジトリ内の実装へ移行
- 不明、曖昧、引数不足、排他的なオプションの検出を強化
- 不正な短縮オプションの組み合わせを途中まで適用しないよう修正
- 曖昧な長形式オプションが後続の値を消費しないよう修正
- 特殊なプロパティ名をCLIオプションとして安全に格納
- 現行markedのCommonJS APIでMarkdownをHTMLへ変換できるよう修正

### 文書

- フォーク後の変更履歴を本ファイルへ明記
- フォーク後に変更した既存ソースファイルの著作権欄へ`© 2026 Hiroya Kubo`を追記

### 互換性

- 有効な既存CLI呼び出しとの互換性維持を方針としています。
- 実行環境の最低Node.jsバージョンと依存パッケージは上流`v0.8.1`から変更されています。

### 関連資料

- [Pull Request #2](https://github.com/kubohiroya/rubygana/pull/2)
- [GitHub Release v0.9.0](https://github.com/kubohiroya/rubygana/releases/tag/v0.9.0)
- [データ出典](SOURCES.md)
- [第三者ライセンス](THIRD_PARTY_NOTICES.md)

# アプリを追加する

各アプリの説明は、アプリごとのフォルダーに分けて管理します。

1. `apps/_template` フォルダーを複製し、新しいアプリIDのフォルダー名にします（例：`apps/my-app`）。
2. `app.json` のアプリ名、カテゴリ、紹介文、画像、配信リンクを編集します。
3. `assets/icon.svg` と `assets/preview-01.svg` をアプリの素材に差し替えます。画像は SVG、PNG、WebP などを使えます。
4. `apps/apps.json` に新しいフォルダー名を追加します。

一覧ページと詳細ページは `app.json` を読み込むため、アプリ表示用の HTML や JavaScript を複製する必要はありません。ローカルではプロジェクトの `start_server.bat` から確認できます。

## `app.json` の項目

- `id`: フォルダー名と同じID
- `name`: アプリ名
- `developer`: 開発者名または「個人開発」
- `category`: 一覧のカテゴリ
- `kind`: アプリの種類（スコアボード、カウンターなど）。詳細ページで改行する場合は `\n` を使用
- `summary`: 一覧カードに表示する短い説明
- `description`: 詳細ページに表示する紹介文
- `tagline`: 詳細ページの短いキャッチコピー
- `features`: 詳細ページに並べる機能の見出しと説明
- `notes`: 詳細ページに表示する利用上の注意
- `icon`: アプリアイコンのファイルパス（アプリフォルダーからの相対パス）
- `screenshots`: 詳細ページの画像。`src`、`alt`、`caption` を指定します。配列順に左から表示され、末尾に追加すると右側に並びます。画像ファイルを追加した後、ここにも登録してください。
- `links`: 配信先やWebアプリのリンク。`label` と `url` を指定。未公開の場合は空配列

例：`"links": [{"label": "Google Playで見る", "url": "https://play.google.com/store/apps/details?id=..."}]`

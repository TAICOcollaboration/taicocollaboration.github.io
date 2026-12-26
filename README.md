# TAICOワークショップのウェブサイト

[Jekyll](https://jekyllrb.com/) で作ったサイトです。GitHub Pages が自動でビルドするので、HTMLを手で書き出す必要はありません。

## 更新のしかた

| 変えたいもの | 編集するファイル |
|---|---|
| プログラム | `_data/program.yml` |
| 招待講演者 | `_data/speakers.yml` |
| 各ページの文章 | `index.md`、`registration.md`、`information.md` |
| サイト名、メニュー | `_config.yml` |
| 共通のヘッダー、フッター | `_layouts/default.html` |
| 色、文字の大きさなど | `assets/site.css` |

サイト内のリンクや画像は `{{ '/program' | relative_url }}` のように書いてください。Forkで試すときも正しく表示されます。

## 手元で確認する

Ruby が必要です。

```bash
bundle install
```

```bash
bundle exec jekyll serve
```

ブラウザで <http://localhost:4000> を開きます。

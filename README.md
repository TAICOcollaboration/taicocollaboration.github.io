# TAICO Collaborationのウェブサイト

[Jekyll](https://jekyllrb.com/) で作ったサイトです。GitHub Pages が自動でビルドするので、HTMLを手で書き出す必要はありません。

## 更新のしかた

| 変えたいもの | 編集するファイル |
|---|---|
| 全体のトップページ | `index.md` |
| 各回の名称、日程、会場、趣旨 | `workshops/<回>/index.md` |
| 各回のプログラム、講演者 | `workshops/<回>/program.md`、`participants.md` |
| 各回の参加登録、案内 | `workshops/<回>/registration.md`、`information.md` |
| サイト名、メニュー | `_config.yml` |
| 共通のヘッダー、フッター | `_layouts/default.html` |
| 色、文字の大きさなど | `assets/site.css` |

Workshopsページの一覧は、各回の `index.md` から自動で作られます。

サイト内のリンクは `{{ '/workshops/2/program' | relative_url }}` のように書いてください。Forkで試すときも正しく表示されます。

## 次の回を追加する

1. `workshops/2/` を `workshops/3/` にコピーし、中身を書き換えます。
2. `workshops/3/index.md` の `title` と `workshop`（回の番号）を変え、`upcoming: true` を付けます。
3. 終わった回の `index.md` から `upcoming: true` の行を消します。

## 参加者一覧（Googleフォームと連動）

`workshops/<回>/participants.md` の `attendees_csv` に、氏名と所属だけの「公開用」シートをCSVで「ウェブに公開」したURLを書くと、Participantsページに自動で表示されます。

- 1行目は見出し、A列は氏名、B列は所属です。
- 「ドキュメント全体」は公開しないでください。メールアドレスなども誰でも見られるようになります。
- 掲載をやめるときは、回答シートの掲載可否を「掲載しない」に変えます。「公開用」シートは直接編集しません。

## 手元で確認する

Ruby が必要です。

```bash
bundle install
```

```bash
bundle exec jekyll serve
```

ブラウザで <http://localhost:4000> を開きます。

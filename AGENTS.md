# Google Search Console の運用ルール

このサイトは GitHub Pages の `https://nanashinoce.github.io/APP-portal/` で公開され、Google Search Console に URL プレフィックス プロパティとして登録されています。所有権は HTML ファイル方式で確認済みです。

## 所有権確認ファイル

- ルートの `google7a9f25317d0ad379.html` は Search Console の所有権確認ファイルです。削除、移動、リネーム、内容の変更をしないでください。
- ファイルの内容は次の1行のまま維持してください。

  ```text
  google-site-verification: google7a9f25317d0ad379.html
  ```

## ページとサイトマップ

- `apps/` 配下のページを追加、削除、リネームした場合は、同じ変更に合わせて `sitemap.xml` の `<url>` エントリーも更新してください。
- `sitemap.xml` の URL は `https://nanashinoce.github.io/APP-portal/` から始まる絶対 URL にしてください。
- 新しいページには `<title>`、`<meta name="description">`、そのページ自身の URL を指す `<link rel="canonical">` を必ず設定してください。

## 変更禁止箇所

- `robots.txt` の `Sitemap` 行を変更しないでください。
- ルート `index.html` の `<link rel="canonical">` を変更しないでください。

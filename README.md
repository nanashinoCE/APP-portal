# 臨床工学DX Lab

臨床工学技士による医療業務改善・ICT活用・アプリ開発・学術研究の情報を発信する静的サイトです。HTML・CSS・JavaScriptだけで構成し、GitHub Pagesのプロジェクトサイトで動作する相対パスを使っています。公開URLは `https://nanashinoce.github.io/APP-portal/` です。

## ローカルプレビュー

リポジトリのルートで次を実行し、ブラウザで <http://localhost:8000/> を開きます。

```sh
python3 -m http.server 8000
```

## アプリ情報の更新

`assets/js/apps.js`の`APP_CATALOG`にアプリ情報を追加・編集します。`status`は`unset`、`preparing`、`development`、`live`から選べます。アイコンは`assets/images/`に置き、`icon`にルートからの相対パスを設定します。ストア・プライバシーポリシーのURLは`storeUrl`と`privacyUrl`、スクリーンショットは`screenshots`に設定できます。全アプリ共通のお問い合わせ先は`SITE_SETTINGS.contactUrl`で変更します。

アプリを追加する場合は、`apps/<slug>/`に`index.html`、`privacy.html`、`support.html`を追加し、既存ページの`data-app`と`data-page`を参考にしてください。共通の見た目は`assets/css/styles.css`、共通表示処理は`assets/js/site.js`で管理します。リンク・アセットの参照は各ページからの相対パスです。

## 公開前に確定する情報

- MediRepo、DialyOrderの正式なプライバシーポリシーとストアURL
- サポートの受付条件・対応方法の詳細
- VA Note、DialyOrderのスクリーンショット

VA Noteの配信状態・App Store・プライバシーポリシー、MediRepoのスクリーンショット、共通のお問い合わせフォームと開発者プロフィールは登録済みです。未確定情報はサイト上で未設定・準備中と表示しています。情報確定後に正式な内容へ差し替えてください。

## SEO・検索エンジン

- ページ別のtitle、description、canonical、OGPは各HTMLの`<head>`に設定しています。
- `sitemap.xml`に公開対象ページを列挙し、`robots.txt`から参照しています。現時点でnoindexやクロール拒否は設定していません。
- Google Search ConsoleでHTMLタグによる所有権確認を行う場合は、発行された`google-site-verification`メタタグを`index.html`の`<head>`内にあるコメント位置へ追加してください。確認後にサイトマップ`https://nanashinoce.github.io/APP-portal/sitemap.xml`を送信します。

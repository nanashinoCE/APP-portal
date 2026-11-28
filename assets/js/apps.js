/* アプリ情報はここに集約します。公開状態や掲載画像は確定後に更新してください。 */
window.APP_CATALOG = [
  {
    slug: "va-note",
    name: "VA Note",
    category: "バスキュラーアクセス管理支援アプリ",
    summary: "シャントエコーからVAIVT、画像管理までを一つの端末で管理。",
    features: [
      "シャントエコーからVAIVT、画像管理まで、VA管理を一つの端末で管理できます。",
      "施設ごとのアラート値や患者個別のアラートを設定し、異常の早期発見を支援します。",
      "PDF出力、匿名化処理、バックアップ機能を備えています。"
    ],
    status: "live",
    visual: "vascular",
    icon: "assets/images/va-note.png",
    storeUrl: "https://apps.apple.com/jp/app/va-note/id6761423246",
    privacyUrl: "https://nanashinoce.github.io/VAapp-setsumei/privacy.html",
    screenshots: []
  },
  {
    slug: "medirepo",
    name: "MediRepo",
    reading: "メディレポ",
    category: "医療機器の修理依頼・対応履歴管理アプリ",
    summary: "医療機器の修理依頼を、画像や動画を添えて簡単に報告。",
    features: [
      "医療機器の修理依頼を簡単に報告できます。",
      "画像や動画を送信できます。",
      "QRコードとGS1バーコードの読み取りに対応します。",
      "ダッシュボードで件数の把握や比較ができます。"
    ],
    status: "preparing",
    visual: "repair",
    icon: "assets/images/medirepo.png",
    screenshots: [
      { src: "assets/images/medirepo-screens/01-home.png", alt: "MediRepoのホーム画面" },
      { src: "assets/images/medirepo-screens/02-registration.png", alt: "MediRepoの修理依頼登録画面" },
      { src: "assets/images/medirepo-screens/03-scan.png", alt: "MediRepoのバーコード読み取り画面" },
      { src: "assets/images/medirepo-screens/04-timeline.png", alt: "MediRepoの対応タイムライン画面" },
      { src: "assets/images/medirepo-screens/05-dashboard.png", alt: "MediRepoのダッシュボード画面" },
      { src: "assets/images/medirepo-screens/06-history.png", alt: "MediRepoの修理依頼履歴画面" }
    ]
  },
  {
    slug: "dialyorder",
    name: "DialyOrder",
    category: "透析液製剤発注支援アプリ",
    summary: "日常の使用数から透析液の発注量を予測。",
    features: [
      "日常の使用数をもとに、透析液の発注量を予測できます。",
      "様々な透析液の使用状態に対応します。"
    ],
    status: "development",
    visual: "order",
    icon: "assets/images/dialyorder.png",
    screenshots: []
  }
];

window.APP_STATUS_LABELS = {
  unset: "公開状況 未設定",
  preparing: "配信準備中",
  development: "開発中",
  live: "配信中"
};

window.SITE_SETTINGS = {
  contactUrl: "https://forms.gle/diBPmjsMCHzwVD8x6"
};

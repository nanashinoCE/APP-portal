/* アプリ情報はここに集約します。公開状態や掲載画像は確定後に更新してください。 */
window.APP_CATALOG = [
  {
    slug: "va-note",
    name: "VA Note",
    category: "バスキュラーアクセス管理支援アプリ",
    summary: "シャントエコーからVAIVT、画像管理までを一つの端末で管理。",
    features: [
      "シャントエコーからVAIVT、画像管理まで、VA管理を一つの端末で管理できます。",
      "患者別計測値の強調表示機能や、施設ごとの計測値強調機能を備え、異常の早期発見を支援します。",
      "PDF出力、匿名化処理、バックアップ機能を備えています。"
    ],
    status: "live",
    version: "2.4.1",
    firstReleaseDate: "2026年7月6日",
    latestReleaseDate: "2026年12月4日",
    screenshotNotice: "掲載している画像は開発時に作成したサンプルです。画像内の氏名・ID・測定値・画像などは加工または架空のデータであり、実在の患者データは使用していません。",
    visual: "vascular",
    icon: "assets/images/va-note.png",
    storeUrl: "https://apps.apple.com/jp/app/va-note/id6761423246",
    privacyUrl: "https://nanashinoce.github.io/VAapp-setsumei/privacy.html",
    screenshots: [
      { src: "assets/images/va-note-screens/05-dashboard.png", alt: "VA Noteのダッシュボード画面" },
      { src: "assets/images/va-note-screens/01-patient-detail.png", alt: "VA Noteの患者詳細画面" },
      { src: "assets/images/va-note-screens/02-shunt-echo-list.png", alt: "VA Noteのシャントエコーレポート一覧画面" },
      { src: "assets/images/va-note-screens/03-shunt-echo-detail.png", alt: "VA Noteのシャントエコーレポート詳細画面" },
      { src: "assets/images/va-note-screens/04-vaivt-detail.jpg", alt: "VA NoteのVAIVT詳細画面" }
    ]
  },
  {
    slug: "medirepo",
    name: "ME Repair Report",
    reading: "MEリペア",
    category: "医療機器の修理依頼・対応履歴管理アプリ",
    summary: "医療機器の修理依頼を、画像や動画を添えて簡単に報告。",
    features: [
      "医療機器の修理依頼を簡単に報告できます。",
      "画像や動画を送信できます。",
      "QRコードとGS1バーコードの読み取りに対応します。",
      "ダッシュボードで件数の把握や比較ができます。"
    ],
    status: "live",
    version: "1.1",
    firstReleaseDate: "2026年12月2日",
    latestReleaseDate: "2026年12月4日",
    visual: "repair",
    icon: "assets/images/me-repair-report.png",
    storeUrl: "https://apps.apple.com/jp/app/medirepo-%E3%83%A1%E3%83%87%E3%82%A3%E3%83%AC%E3%83%9D/id6838589103",
    privacyPolicy: {
      updatedAt: "2026年11月29日",
      sections: [
        {
          title: "1. 適用範囲と運営者",
          paragraphs: [
            "本ポリシーは、ME Repair Report（MEリペア、以下「本アプリ」）における利用者情報の取扱いを定めるものです。運営者はAPP PORTAL（開発者：nanashinoCE）です。"
          ]
        },
        {
          title: "2. 本アプリで取り扱う情報",
          paragraphs: [
            "本アプリでは、利用者が入力・登録する施設や部署、報告者、機器の名称・型式・製造番号・管理番号、故障内容、修理依頼・対応履歴、メール宛先等の情報を取り扱います。修理依頼に添付する画像・動画、QRコードやGS1バーコードから読み取って登録する情報も含まれます。入力内容や添付物に患者・職員等を識別できる情報が含まれる場合があります。"
          ]
        },
        {
          title: "3. 保存と利用目的",
          paragraphs: [
            "本アプリのデータは、アプリの機能提供のため、利用者の端末内に保存されます。本アプリのコード上、運営者が管理するサーバーへデータを自動送信・集約する機能は設けていません。運営者が本アプリを通じて利用者情報を恒常的に収集・管理することを目的としていません。",
            "本アプリに保存された情報は、修理依頼の作成・閲覧・更新、対応履歴の管理、集計、メール等の共有データ作成、バックアップ・復元に利用されます。問い合わせフォームに入力された情報は、その問い合わせへの回答と必要な連絡に利用します。"
          ]
        },
        {
          title: "4. メール・共有・バックアップ等による外部提供",
          paragraphs: [
            "利用者がメール作成、共有、ファイル書き出し等を操作した場合、選択した宛先、メールアプリ、共有先または保存先に情報が渡ることがあります。メールの送信先への到達や、共有先での保存・削除は本アプリでは確認・管理できません。各サービスの取扱いは、それぞれの提供者の規約・プライバシーポリシーにも従います。",
            "本アプリのバックアップ機能では、本アプリに保存されたデータをパスワードで暗号化したファイルとして書き出します。保存先の選択、ファイルと復元パスワードの管理は利用者が行います。パスワードを失うと復元できない場合があります。運営者はバックアップファイルや外部サービス上のデータを保管しません。"
          ]
        },
        {
          title: "5. カメラ・写真等のアクセス",
          paragraphs: [
            "QRコード・GS1バーコードの読み取り、画像・動画の撮影や選択など、利用者が該当機能を使う場合にカメラ、写真ライブラリ、マイク等へのアクセスを求めることがあります。アクセス許可は端末の設定で変更できます。読み取った情報や撮影・選択した画像等は、本アプリの機能に必要な範囲で利用し、前項のように利用者が共有等を操作した場合を除き、運営者のサーバーへ自動送信しません。"
          ]
        },
        {
          title: "6. 利用者による情報の管理",
          paragraphs: [
            "利用者は、入力・保存・共有する情報について、利用目的と必要性を確認し、本人への説明や同意その他の適法な手続、所属施設の規程、保存期間、共有先の権限を確認してください。患者を特定できる情報は、業務上必要な場合に限り、施設のルールに従って取り扱ってください。",
            "入力内容の正確性、宛先の確認、端末・アカウント・バックアップファイル・復元パスワードの安全な管理、必要なバックアップの作成、および利用者が選択した外部サービス上の情報管理は、利用者の責任で行ってください。アプリ内でデータを削除しても、書き出し済みのファイル、メール、共有先または端末バックアップ等に複製が残る場合があります。"
          ]
        },
        {
          title: "7. 医療機器・業務上の注意",
          paragraphs: [
            "本アプリは修理依頼と対応履歴の記録・共有を補助するものであり、医療機器の故障診断、修理要否、安全性、使用可否または医療上の判断を行うものではありません。機器の使用・停止、患者対応、修理や保守の判断は、機器の説明書、製造販売業者等の案内および所属施設の手順に従い、権限を有する担当者が行ってください。",
            "本アプリの記録や集計だけを根拠に、患者の診療、機器の安全性または業務上の重要な判断を行わないでください。必要な記録は、所属施設の定める正式な記録・管理手段でも確認してください。"
          ]
        },
        {
          title: "8. 保管期間・削除と安全管理",
          paragraphs: [
            "端末内のデータは、利用者が本アプリ上で管理・削除してください。運営者は端末内のデータを遠隔で確認、削除または復旧できません。アプリの削除、端末の故障・紛失、OSやアプリの更新等によりデータが失われる可能性があるため、必要に応じ利用者自身でバックアップを作成してください。"
          ]
        },
        {
          title: "9. 免責と責任の範囲",
          paragraphs: [
            "利用者は、本アプリの利用、入力・共有する情報の適法性と正確性、宛先の選定、端末および保存先の管理について、自ら確認し責任を負います。運営者は本アプリの適切な動作の維持に努めますが、常に中断なく動作すること、すべてのデータが正確・完全に保存されること、またはデータを復旧できることを保証するものではありません。",
            "本アプリの利用に関連して生じる運営者および利用者の権利・責任は、適用される法令に従って取り扱われます。本ポリシーは、法令上免除できない責任を免除したり、利用者の法令上の権利を制限したりするものではありません。"
          ]
        },
        {
          title: "10. ポリシーの変更",
          paragraphs: [
            "本ポリシーは、法令や本アプリの機能・情報の取扱いに応じて変更することがあります。重要な変更は本ページに掲載し、掲載時から適用します。"
          ]
        },
        {
          title: "11. お問い合わせ",
          paragraphs: [
            "本ポリシーおよび本アプリに関するお問い合わせは、共通のお問い合わせフォームからご連絡ください。内容を確認のうえ個別に対応します。フォームへ患者を識別できる情報や診療記録を入力しないでください。フォームで入力した情報はフォーム提供者の取扱いにも従います。"
          ],
          contactLink: true
        }
      ]
    },
    screenshots: [
      { src: "assets/images/medirepo-screens/01-home.png?v=20261204", alt: "ME Repair Reportのホーム画面" },
      { src: "assets/images/medirepo-screens/02-registration.png?v=20261204", alt: "ME Repair Reportの修理依頼登録画面" },
      { src: "assets/images/medirepo-screens/03-scan.png?v=20261204", alt: "ME Repair Reportのバーコード読み取り画面" },
      { src: "assets/images/medirepo-screens/04-timeline.png?v=20261204", alt: "ME Repair Reportの対応タイムライン画面" },
      { src: "assets/images/medirepo-screens/05-dashboard.png?v=20261204", alt: "ME Repair Reportのダッシュボード画面" },
      { src: "assets/images/medirepo-screens/06-history.png?v=20261204", alt: "ME Repair Reportの修理依頼履歴画面" }
    ]
  },
  {
    slug: "dialyorder",
    name: "DialyOrder",
    category: "透析液製剤発注支援アプリ",
    summary: "発注計算・使用実績・発注履歴・集計をひとつに。",
    features: [
      "期間や災害備蓄を設定し、透析液製剤・関連品の必要箱数を見積もれます。",
      "患者数や使用量を日別・週別・月別に記録できます。",
      "発注履歴を確認し、使用量や発注量をグラフで集計できます。"
    ],
    status: "live",
    version: "1.0",
    firstReleaseDate: "2026年12月3日",
    latestReleaseDate: "2026年12月3日",
    visual: "order",
    icon: "assets/images/dialyorder.png",
    storeUrl: "https://apps.apple.com/app/dialyorder-%E3%83%80%E3%82%A4%E3%82%A2%E3%83%AA%E3%83%BC%E3%82%AA%E3%83%BC%E3%83%80%E3%83%BC/id6838293566",
    privacyPolicy: {
      updatedAt: "2026年11月30日",
      sections: [
        {
          title: "1. 適用範囲と運営者",
          paragraphs: [
            "本ポリシーは、DialyOrder（以下「本アプリ」）における利用者情報の取扱いを定めるものです。運営者はAPP PORTAL（開発者：nanashinoCE）です。"
          ]
        },
        {
          title: "2. 取り扱う情報",
          paragraphs: [
            "本アプリでは、透析液製剤の発注量を予測する機能のため、利用者が入力または設定する製剤の情報、日々の使用数、発注量の予測に必要な情報を取り扱います。入力・設定する内容によっては、施設や業務に関する情報が含まれることがあります。",
            "患者の氏名、患者番号、診療情報など、患者個人を識別できる情報を本アプリに入力しないでください。"
          ]
        },
        {
          title: "3. 利用目的",
          paragraphs: [
            "利用者が入力・設定した情報は、製剤の使用状況の確認と発注量の予測など、本アプリの機能を提供するために利用します。お問い合わせフォームに入力された情報は、お問い合わせへの回答と必要な連絡に利用します。"
          ]
        },
        {
          title: "4. 保存と外部送信",
          paragraphs: [
            "本アプリ内の情報の保存場所や、端末・外部サービスへの送信の有無は、利用する機能や公開版の実装により異なる場合があります。利用者は、アプリ内の案内、端末の設定および共有先サービスの設定を確認してください。運営者が情報を取得する機能を利用する場合、その情報は本ポリシーに記載した目的の範囲で取り扱います。",
            "利用者が共有、書き出しその他の操作を行う場合、選択したアプリ、宛先、保存先または外部サービスに情報が渡ることがあります。外部サービス上での情報の取扱いは、それぞれの提供者の規約・プライバシーポリシーに従います。"
          ]
        },
        {
          title: "5. 利用者による情報管理",
          paragraphs: [
            "入力内容の正確性、入力する情報の必要性、端末やアカウントの安全な管理、および外部サービスへ共有した情報の管理は、利用者の責任で行ってください。施設の情報管理規程がある場合は、それに従って本アプリを利用してください。",
            "本アプリ上で情報を削除した場合でも、端末のバックアップ、書き出したファイル、共有先などに複製が残ることがあります。"
          ]
        },
        {
          title: "6. 発注予測に関する注意",
          paragraphs: [
            "本アプリが表示する予測は、入力された情報等をもとに発注業務を補助するものであり、実際の使用量、在庫、納期、施設の運用状況を保証するものではありません。発注内容は、利用者が最新の使用状況・在庫・納入条件を確認したうえで決定してください。本アプリの予測だけを根拠に、業務上重要な判断を行わないでください。"
          ]
        },
        {
          title: "7. 保管期間と削除",
          paragraphs: [
            "利用者が入力した情報の保管場所や削除方法は、利用する機能と公開版の実装に応じてアプリ内の案内または端末の設定で確認してください。端末の故障・紛失、アプリの削除や更新などにより、情報が失われることがあります。必要な情報は利用者自身で適切に記録・保管してください。"
          ]
        },
        {
          title: "8. ポリシーの変更",
          paragraphs: [
            "本ポリシーは、法令、本アプリの機能または情報の取扱いに応じて変更することがあります。変更後の内容は本ページに掲載します。"
          ]
        },
        {
          title: "9. お問い合わせ",
          paragraphs: [
            "本ポリシーおよび本アプリに関するお問い合わせは、共通のお問い合わせフォームからご連絡ください。患者を識別できる情報や診療情報はフォームに入力しないでください。フォームで入力した情報は、フォーム提供者の取扱いにも従います。"
          ],
          contactLink: true
        }
      ]
    },
    screenshots: [
      { src: "assets/images/dialyorder-screens/01-home.png", alt: "DialyOrderのホーム画面" },
      { src: "assets/images/dialyorder-screens/02-order-settings.png", alt: "発注条件の設定画面" },
      { src: "assets/images/dialyorder-screens/03-order-estimate.png", alt: "透析液製剤の発注数見積もり画面" },
      { src: "assets/images/dialyorder-screens/04-usage-records.png", alt: "使用実績の一覧画面" },
      { src: "assets/images/dialyorder-screens/05-usage-detail.png", alt: "使用実績の詳細画面" },
      { src: "assets/images/dialyorder-screens/06-order-history.png", alt: "発注履歴の一覧画面" },
      { src: "assets/images/dialyorder-screens/07-dashboard-graph.png", alt: "発注量をグラフで示すダッシュボード" }
    ]
  },
  {
    slug: "medreorder",
    name: "MedReOrder",
    category: "医療業務支援アプリ",
    summary: "現在開発中です。機能や提供時期などの詳細は、確定後に掲載します。",
    status: "development",
    visual: "order",
    icon: "assets/images/medreorder.png"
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

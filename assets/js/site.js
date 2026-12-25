(function () {
  const root = document.body.dataset.root || ".";
  const apps = window.APP_CATALOG || [];
  const statuses = window.APP_STATUS_LABELS || {};
  const settings = window.SITE_SETTINGS || {};
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const header = document.querySelector("[data-site-header]");
  if (header) {
    header.innerHTML = `
      <div class="header-inner">
        <a class="brand" href="${root}/index.html" aria-label="臨床工学DX Lab トップページ"><img class="brand-mark-image" src="${root}/assets/images/medical-dx-cross.png" alt=""><span class="brand-name">臨床工学DX Lab<small>Clinical Engineering DX Lab</small></span></a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span><span class="sr-only">メニュー</span></button>
        <nav class="primary-nav" id="primary-nav" aria-label="メインナビゲーション">
          <a href="${root}/index.html#apps">アプリ一覧</a><a href="${root}/index.html#approach">医療DX・業務改善</a><a href="${root}/index.html#about">サイトについて</a><a class="nav-contact" href="${root}/index.html#contact">お問い合わせ</a><a class="nav-share" data-x-share target="_blank" rel="noopener noreferrer">𝕏で投稿</a>
        </nav>
      </div>`;
  }

  const shareLink = document.querySelector("[data-x-share]");
  if (shareLink) {
    const canonicalUrl = document.querySelector('link[rel="canonical"]')?.href || window.location.href;
    const shareUrl = new URL("https://twitter.com/intent/tweet");
    shareUrl.searchParams.set("text", document.title);
    shareUrl.searchParams.set("url", canonicalUrl);
    shareLink.href = shareUrl.toString();
    shareLink.setAttribute("aria-label", "このページをXに投稿");
  }

  const footer = document.querySelector("[data-site-footer]");
  if (footer) {
    footer.innerHTML = `
      <div class="footer-main"><a class="brand brand-footer" href="${root}/index.html"><img class="brand-mark-image" src="${root}/assets/images/medical-dx-cross.png" alt=""><span class="brand-name">臨床工学DX Lab<small>Clinical Engineering DX Lab</small></span></a><p>医療現場の課題を、技術と研究で解決する。</p></div>
      <div class="footer-bottom"><span>© 臨床工学DX Lab</span><nav aria-label="フッターナビゲーション"><a href="${root}/index.html#apps">アプリ一覧</a><a href="${root}/index.html#about">サイトについて</a><a href="${root}/index.html#contact">お問い合わせ</a></nav></div>`;
  }

  const contactLink = document.querySelector("[data-contact-form]");
  if (contactLink && settings.contactUrl) contactLink.href = settings.contactUrl;

  const visual = (type) => {
    const illustrations = {
      vascular: '<span class="vessel vessel-a"></span><span class="vessel vessel-b"></span><span class="visual-dot"></span>',
      repair: '<span class="device-screen"><i></i><i></i><i></i></span><span class="device-tool"></span>',
      order: '<span class="order-sheet"><i></i><i></i><i></i><b></b></span><span class="order-plus">+</span>'
    };
    return illustrations[type] || illustrations.vascular;
  };

  const iconImage = (app) => app.icon
    ? `<img class="app-icon-image" src="${root}/${escapeHtml(app.icon)}" alt="${escapeHtml(app.name)}のアプリアイコン" loading="lazy" decoding="async">`
    : "";

  const list = document.querySelector("[data-app-list]");
  if (list) {
    list.innerHTML = apps.map((app, index) => `
      <article class="app-card app-card-${escapeHtml(app.visual)}">
        <a class="app-card-link" href="${root}/apps/${escapeHtml(app.slug)}/index.html" aria-label="${escapeHtml(app.name)}の紹介ページ">
          <div class="app-visual ${escapeHtml(app.visual)}-visual${app.icon ? " has-app-icon" : ""}">${app.icon ? iconImage(app) : visual(app.visual)}<span class="visual-wordmark">${escapeHtml(app.name)}</span></div>
          <div class="app-card-body"><div class="app-card-top"><span class="app-index">APP ${String(index + 1).padStart(3, "0")}</span><span class="pill pill-muted">${escapeHtml(statuses[app.status] || statuses.unset)}</span></div>
            <h3>${escapeHtml(app.name)}${app.reading ? `<span class="app-reading">${escapeHtml(app.reading)}</span>` : ""}</h3>
            <p>${escapeHtml(app.category)}<br>${escapeHtml(app.summary || "")}</p><span class="text-link">アプリについて</span>
          </div>
        </a>
      </article>`).join("");
  }

  const appPage = document.querySelector("[data-app-page]");
  if (appPage) {
    const app = apps.find((entry) => entry.slug === appPage.dataset.app);
    if (!app) {
      appPage.innerHTML = '<div class="message-panel"><h1>アプリ情報が見つかりません</h1><a class="text-link" href="' + root + '/index.html#apps">アプリ一覧へ戻る</a></div>';
      return;
    }
    const page = appPage.dataset.page || "overview";
    const appContactUrl = app.supportUrl || settings.contactUrl;
    const pageTitle = page === "privacy" ? "プライバシーポリシー" : page === "support" ? "サポート" : "アプリ紹介";
    let content = "";
    if (page === "privacy") {
      content = app.privacyUrl
        ? `<div class="notice-card"><span class="notice-icon" aria-hidden="true">i</span><div><h2>プライバシーポリシー</h2><p>${escapeHtml(app.name)}のプライバシーポリシーは、次のページで公開されています。</p><a class="button button-primary external-link" href="${escapeHtml(app.privacyUrl)}" target="_blank" rel="noopener noreferrer">プライバシーポリシーを確認する</a></div></div>`
        : app.privacyPolicy
          ? `<article class="privacy-policy"><p>最終更新日：${escapeHtml(app.privacyPolicy.updatedAt)}</p>${app.privacyPolicy.sections.map((section) => `<section class="policy-section"><h2>${escapeHtml(section.title)}</h2>${section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}${section.contactLink && appContactUrl ? `<p><a class="text-link external-link" href="${escapeHtml(appContactUrl)}" target="_blank" rel="noopener noreferrer">お問い合わせフォーム</a></p>` : ""}</section>`).join("")}</article>`
        : `<div class="notice-card"><span class="notice-icon" aria-hidden="true">i</span><div><h2>正式な内容は未掲載です</h2><p>${escapeHtml(app.name)}のプライバシーポリシーは現在準備中です。正式な文書が確定した後、このページを更新します。</p></div></div><p class="placeholder-note">このページは公開前の仮ページです。正式なプライバシーポリシーとして使用しないでください。</p>`;
    } else if (page === "support") {
      content = appContactUrl
        ? `<div class="notice-card"><span class="notice-icon" aria-hidden="true">?</span><div><h2>${escapeHtml(app.name)}のお問い合わせ</h2><p>お問い合わせフォームからご連絡ください。患者を識別できる情報や診療情報は入力しないでください。</p><a class="button button-primary external-link" href="${escapeHtml(appContactUrl)}" target="_blank" rel="noopener noreferrer">お問い合わせフォーム</a></div></div>`
        : `<div class="notice-card"><span class="notice-icon" aria-hidden="true">?</span><div><h2>サポート情報は準備中です</h2><p>${escapeHtml(app.name)}のサポート窓口・対応方法は未設定です。情報が確定次第、このページを更新します。</p></div></div><p class="placeholder-note">お問い合わせ先や受付条件は、確定後に掲載します。</p>`;
      if (Array.isArray(app.supportFaq)) {
        content += `<article class="intro-sections"><section class="intro-section"><h2>よくある質問</h2>${app.supportFaq.map((faq) => `<div class="intro-block"><h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p></div>`).join("")}</section></article>`;
      }
    } else {
      const screenshots = Array.isArray(app.screenshots) && app.screenshots.length
        ? `<section class="screenshot-section"><span class="detail-label">スクリーンショット</span>${app.screenshotNotice ? `<p class="screenshot-notice">${escapeHtml(app.screenshotNotice)}</p>` : ""}<div class="screenshot-grid">${app.screenshots.map((shot) => `<figure><img src="${root}/${escapeHtml(shot.src)}" alt="${escapeHtml(shot.alt || app.name + 'のスクリーンショット')}" loading="lazy"></figure>`).join("")}</div></section>`
        : "";
      const storeInfo = app.storeUrl
        ? `<a class="text-link" href="${escapeHtml(app.storeUrl)}" target="_blank" rel="noopener noreferrer">App Storeで見る</a>`
        : "リンク未設定";
      const features = Array.isArray(app.features) && app.features.length
        ? `<ul class="feature-list">${app.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}</ul>`
        : "";
      const introSections = Array.isArray(app.introSections) && app.introSections.length
        ? `<article class="intro-sections">${app.introSections.map((section) => `<section class="intro-section"><h2>${escapeHtml(section.title)}</h2>${section.paragraphs ? section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("") : ""}${section.blocks ? section.blocks.map((block) => `<div class="intro-block">${block.heading ? `<h3>${escapeHtml(block.heading)}</h3>` : ""}${block.paragraphs ? block.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("") : ""}${block.items ? `<ul>${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : ""}</div>`).join("") : ""}${section.items ? `<ul>${section.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : ""}</section>`).join("")}</article>`
        : "";
      const releaseInfo = app.version || app.firstReleaseDate || app.latestReleaseDate
        ? `<div class="detail-columns release-columns"><div><span class="detail-label">最新バージョン</span><p>${app.version ? `Ver.${escapeHtml(app.version)}` : "未掲載"}</p></div><div><span class="detail-label">初回リリース</span><p>${app.firstReleaseDate ? escapeHtml(app.firstReleaseDate) : "未掲載"}</p></div><div><span class="detail-label">最新配信日</span><p>${app.latestReleaseDate ? escapeHtml(app.latestReleaseDate) : "未掲載"}</p></div></div>`
        : "";
      const listingNote = app.status === "live"
        ? "App Storeで配信中です。最新の配信状況はApp Storeをご確認ください。"
        : "正式な情報が確定した項目から順次更新します。";
      content = `<div class="detail-summary"><span class="detail-label">アプリ概要</span><h2>${escapeHtml(app.category)}</h2><p>${escapeHtml(app.summary || "アプリの詳細情報は準備中です。")}</p>${features}</div><div class="detail-columns app-meta-columns"><div><span class="detail-label">配信状況</span><p>${escapeHtml(statuses[app.status] || statuses.unset)}</p></div><div><span class="detail-label">ストア</span><p>${storeInfo}</p></div>${app.language ? `<div><span class="detail-label">開発言語</span><p>${escapeHtml(app.language)}</p></div>` : ""}</div>${releaseInfo}${screenshots}${introSections}<div class="notice-card compact-notice"><span class="notice-icon" aria-hidden="true">i</span><div><h2>掲載情報について</h2><p>${escapeHtml(listingNote)}</p></div></div>`;
    }
    appPage.innerHTML = `
      <section class="app-detail-hero"><a class="back-link" href="${root}/index.html#apps">アプリ一覧へ戻る</a><p class="eyebrow">${escapeHtml(app.name)} / ${escapeHtml(pageTitle)}</p><h1>${escapeHtml(app.name)}</h1><p class="detail-category">${escapeHtml(app.category)}</p><span class="pill pill-muted">${escapeHtml(statuses[app.status] || statuses.unset)}</span></section>
      <div class="detail-content"><nav class="detail-tabs" aria-label="アプリ情報"><a class="${page === "overview" ? "is-current" : ""}" href="${root}/apps/${escapeHtml(app.slug)}/index.html">アプリ紹介</a><a class="${page === "privacy" ? "is-current" : ""}" href="${root}/apps/${escapeHtml(app.slug)}/privacy.html">プライバシーポリシー</a><a class="${page === "support" ? "is-current" : ""}" href="${root}/apps/${escapeHtml(app.slug)}/support.html">サポート</a></nav>${content}</div>`;
      document.title = `${app.name}｜${pageTitle} — 臨床工学DX Lab`;
      const description = document.querySelector('meta[name="description"]');
      const canonical = document.querySelector('link[rel="canonical"]');
      const ogTitle = document.querySelector('meta[property="og:title"]');
      const ogDescription = document.querySelector('meta[property="og:description"]');
      const ogUrl = document.querySelector('meta[property="og:url"]');
      if (description && page === "overview") description.content = `${app.name}の紹介。${app.category}として、医療現場の業務改善を支援するアプリの機能と掲載情報を紹介します。`;
      if (canonical) canonical.href = `https://nanashinoce.github.io/APP-portal/apps/${app.slug}/${page === "privacy" || page === "support" ? page + ".html" : "index.html"}`;
      if (ogTitle) ogTitle.content = document.title;
      if (ogDescription && description) ogDescription.content = description.content;
      if (ogUrl && canonical) ogUrl.content = canonical.href;
  }

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open", !expanded);
    });
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });
  }
})();

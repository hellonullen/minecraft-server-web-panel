const {
  escapeHtml,
  renderVoteSidebarWidget,
  renderFooterAttribution,
  verifyRenderedHtml,
} = require("./shardstats");

function renderPage({ config, ssCtx, status, activeNav, title, content }) {
  const navItems = [
    { id: "home", href: "/", label: "Home" },
    { id: "vote", href: "/vote", label: "Vote" },
    { id: "store", href: "/store", label: "Store" },
    { id: "rules", href: "/rules", label: "Rules" },
  ];

  const navHtml = navItems
    .map(
      (item) =>
        `<a href="${item.href}" class="mc-nav__link ${activeNav === item.id ? "is-active" : ""}">${item.label}</a>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)} — ${escapeHtml(config.server.name)}</title>
  <link rel="stylesheet" href="/css/style.css" />
</head>
<body data-ss-sig="${escapeHtml(ssCtx.signature)}">
  <header class="mc-header">
    <div class="container mc-header__inner">
      <a href="/" class="mc-brand">
        <span class="mc-cube">◆</span>
        <div>
          <strong>${escapeHtml(config.server.name)}</strong>
          <small>${escapeHtml(config.server.version)}</small>
        </div>
      </a>
      <nav class="mc-nav">${navHtml}</nav>
      <a href="${escapeHtml(config.server.discordUrl)}" target="_blank" rel="noopener" class="mc-btn mc-btn--ghost">Discord</a>
    </div>
  </header>

  <section class="mc-hero">
    <div class="container mc-hero__inner">
      <span class="mc-pill mc-pill--em">● ${status.playersOnline} / ${status.playersMax} PLAYERS ONLINE</span>
      <h1>${escapeHtml(config.server.name)}</h1>
      <p>${escapeHtml(config.server.tagline)}</p>
      <div class="mc-ip-bar">
        <button type="button" class="mc-btn mc-btn--emerald" data-copy-ip="${escapeHtml(config.server.javaIp)}">
          Copy Java IP: <strong>${escapeHtml(config.server.javaIp)}</strong>
        </button>
        <span class="mc-bedrock-pill">Bedrock Port: <strong>${escapeHtml(config.server.bedrockPort)}</strong></span>
      </div>
    </div>
  </section>

  <main class="container mc-grid" id="panel-root">
    <div class="mc-main">${content}</div>
    <aside class="mc-sidebar">
      ${renderVoteSidebarWidget(ssCtx, config.server.name)}
    </aside>
  </main>

  ${renderFooterAttribution(ssCtx, config.server.name)}

  <script src="/js/panel.js" defer></script>
</body>
</html>`;

  return verifyRenderedHtml(html, ssCtx);
}

module.exports = { renderPage };

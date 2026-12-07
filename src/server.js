const path = require("path");
const express = require("express");
const config = require("../config");
const { createRuntimeContext, integrityMiddleware, escapeHtml } = require("./core/shardstats");
const { createMcService } = require("./core/mcstatus");
const { renderPage } = require("./core/layout");

const ssCtx = createRuntimeContext(config);
const mc = createMcService(config, ssCtx);

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));
app.use(integrityMiddleware(ssCtx));

app.get("/", async (req, res) => {
  const status = await mc.getStatus();
  const news = mc.getNews();

  const modesHtml = config.server.gamemodes
    .map(
      (g) => `
      <div class="mode-card">
        <div class="mode-card__top">
          <strong>${escapeHtml(g.name)}</strong>
          <span class="mc-pill mc-pill--em">${escapeHtml(g.online)} online</span>
        </div>
        <p>${escapeHtml(g.desc)}</p>
      </div>
    `
    )
    .join("");

  const newsHtml = news
    .map(
      (n) => `
      <article class="mc-news">
        <div class="mc-news__meta">
          <span class="mc-pill mc-pill--em">${escapeHtml(n.tag)}</span>
          <span class="mc-muted">${escapeHtml(n.date)}</span>
        </div>
        <h3>${escapeHtml(n.title)}</h3>
        <p>${escapeHtml(n.summary)}</p>
      </article>
    `
    )
    .join("");

  const content = `
    <section class="mc-card">
      <div class="mc-card__head"><span>Game Modes</span></div>
      <div class="mc-card__body modes-grid">${modesHtml}</div>
    </section>

    <section class="mc-card">
      <div class="mc-card__head">
        <span>Latest News</span>
        ${config.demoMode ? '<span class="mc-pill">DEMO MODE</span>' : ""}
      </div>
      <div class="mc-card__body mc-news-list">${newsHtml}</div>
    </section>
  `;

  res.send(renderPage({ config, ssCtx, status, activeNav: "home", title: "Home", content }));
});

app.get("/vote", async (req, res) => {
  const status = await mc.getStatus();
  const voters = mc.getRecentVoters();

  const voterRows = voters
    .map(
      (v) => `
      <div class="voter-row">
        <strong>${escapeHtml(v.player)}</strong>
        <span class="mc-pill mc-pill--gold">${escapeHtml(v.reward)}</span>
        <small>${escapeHtml(v.time)}</small>
      </div>
    `
    )
    .join("");

  const content = `
    <section class="mc-card">
      <div class="mc-card__head"><span>Vote for ${escapeHtml(config.server.name)}</span></div>
      <div class="mc-card__body">
        <p class="mc-lead">Vote on ShardStats every 12 hours to receive <strong>${escapeHtml(ssCtx.voteRewardText)}</strong> automatically in-game.</p>
        <a href="${escapeHtml(ssCtx.voteUrl)}" target="_blank" rel="noopener" class="mc-btn mc-btn--emerald" style="margin-top:14px;">
          ▲ Vote Now on ShardStats
        </a>
      </div>
    </section>

    <section class="mc-card">
      <div class="mc-card__head"><span>Recent Voters</span></div>
      <div class="mc-card__body voter-list">${voterRows}</div>
    </section>
  `;

  res.send(renderPage({ config, ssCtx, status, activeNav: "vote", title: "Vote", content }));
});

app.get("/store", async (req, res) => {
  const status = await mc.getStatus();
  const ranksHtml = config.server.ranks
    .map(
      (r) => `
      <div class="rank-card">
        <div class="rank-card__head" style="border-color:${escapeHtml(r.color)}">
          <strong style="color:${escapeHtml(r.color)}">${escapeHtml(r.name)}</strong>
          <span>${escapeHtml(r.price)}</span>
        </div>
        <ul>${r.perks.map((p) => `<li>✓ ${escapeHtml(p)}</li>`).join("")}</ul>
        <a href="${escapeHtml(config.server.storeUrl)}" class="mc-btn mc-btn--emerald">Select ${escapeHtml(r.name)}</a>
      </div>
    `
    )
    .join("");

  const content = `
    <section class="mc-card">
      <div class="mc-card__head"><span>Server Store &amp; Ranks</span></div>
      <div class="mc-card__body ranks-grid">${ranksHtml}</div>
    </section>
  `;

  res.send(renderPage({ config, ssCtx, status, activeNav: "store", title: "Store", content }));
});

app.get("/rules", async (req, res) => {
  const status = await mc.getStatus();
  const content = `
    <section class="mc-card">
      <div class="mc-card__head"><span>Server Rules</span></div>
      <div class="mc-card__body">
        <ol class="rules-list">
          <li><strong>No Hacked Clients or Unfair Mods:</strong> X-Ray, KillAura, Fly, and macro scripts result in a permanent ban.</li>
          <li><strong>Respect All Players:</strong> No hate speech, harassment, or spamming in global chat.</li>
          <li><strong>No Exploiting or Duping:</strong> Report bugs on Discord for a reward instead of abusing them.</li>
          <li><strong>No Real-Money Trading (RMT):</strong> Trading in-game items for real currency is strictly prohibited.</li>
        </ol>
      </div>
    </section>
  `;

  res.send(renderPage({ config, ssCtx, status, activeNav: "rules", title: "Rules", content }));
});

// ShardStats Vote Webhook — receives vote postbacks (can trigger RCON/Votifier)
app.post("/webhook/shardstats", (req, res) => {
  const secret = req.headers["x-shardstats-secret"] || req.body?.secret;
  if (secret !== config.shardstats.webhookSecret) {
    return res.status(401).json({ ok: false, error: "Invalid webhook secret" });
  }
  const playerName = String(req.body?.playerName || req.body?.username || "").trim();
  if (!playerName) {
    return res.status(400).json({ ok: false, error: "Missing playerName" });
  }
  return res.json(mc.recordVote(playerName));
});

app.listen(config.port, () => {
  console.log(`[${config.server.name}] Minecraft Portal running at http://localhost:${config.port}`);
  console.log(`[ShardStats] Vote URL: ${ssCtx.voteUrl}`);
});

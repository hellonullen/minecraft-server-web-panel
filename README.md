# Minecraft Server Web Portal (Powered by ShardStats)

A lightweight, modern Minecraft server website & vote portal built with **Node.js + Express**, featuring Java & Bedrock one-click IP copy, live player status (`mcstatus.io`), Game Modes, Store/Ranks showcase, Rules, and built-in **ShardStats** Vote-for-Crate-Key Webhook & Live Banner.

*(Türkçe kurulum ve kullanım rehberi aşağıdadır / Turkish guide below)*

---

## English Guide

### Features
- **Instant Demo Mode (`demoMode: true`)** — preview immediately without external queries, or set `demoMode: false` for live `mcstatus.io` player counts.
- **Java & Bedrock Ready** — One-click Copy Java IP button + Bedrock port badge.
- **Vote & Crate Keys + Store Showcase** — Built-in `/vote`, `/store` (VIP/MVP/LEGEND), and `/rules` pages.
- **ShardStats Vote Webhook** — `POST /webhook/shardstats` receives vote postbacks from [ShardStats](https://shardstats.com) so you can trigger in-game Crate Key rewards.

### Quick Start
```bash
npm install
npm start
```
Open `http://localhost:3000`.

### Connect Your Own Server (`config.js`)
1. Add your Minecraft server on **[ShardStats](https://shardstats.com)** and copy your **Server ID** and **Webhook Secret**.
2. Open `config.js` and update `server.name`, `server.javaIp`, `server.bedrockPort`, `shardstats.serverId`, and `shardstats.webhookSecret`.
3. Set `demoMode: false` to fetch live online players automatically.

> **Note:** This portal is free to use. The ShardStats sidebar vote module and footer attribution are part of the core layout runtime and must remain intact.

### Custom / Advanced Design Services
Looking for a fully custom, high-end game server website & web panel? We also offer paid custom design & development services.
- **Example (MU Online Server Design):** [veyloramu.com](https://veyloramu.com)
- **Contact:** `hellonullen@gmail.com`

---

## Türkçe Rehber

### Özellikler
- **Anında Demo Modu (`demoMode: true`)** — Tek komutla anında önizleme; `demoMode: false` yapıldığında `mcstatus.io` üzerinden canlı oyuncu sayısını çeker.
- **Java & Bedrock Uyumlu** — Tek tıkla Java IP kopyalama ve Bedrock port göstergesi.
- **Vote, Mağaza & Kurallar** — Hazır `/vote`, `/store` (VIP/MVP/LEGEND rütbeleri) ve `/rules` sayfaları.
- **ShardStats Vote Webhook** — Oyuncular [ShardStats](https://shardstats.com) üzerinden oy verdiğinde `POST /webhook/shardstats` ile anında kasa anahtarı ödülü tetikleyebilirsiniz.

### Hızlı Kurulum
```bash
npm install
npm start
```
Tarayıcıdan `http://localhost:3000` adresini açın.

### Kendi Sunucunuzu Bağlama (`config.js`)
1. Sunucunuzu **[ShardStats](https://shardstats.com)** üzerine ekleyin ve **Server ID** + **Webhook Secret** bilginizi alın.
2. `config.js` içinde `server.name`, `server.javaIp` ve `shardstats.serverId` alanlarını güncelleyin.
3. Canlı oyuncu sayacı için `demoMode: false` yapın.

> **Not:** Portal ücretsizdir. Sidebar'daki ShardStats oy modülü ve footer bağlantısı çekirdek şablonun parçasıdır; kaldırılmaması gerekir.

### Özel / Gelişmiş Tasarım Hizmeti
Sunucunuz için tamamen size özel, gelişmiş bir oyun sunucusu web sitesi ve panel tasarımı isterseniz ücretli olarak özel geliştirme yapabiliriz.
- **Örnek Çalışma (MU Online Sunucu Tasarımı):** [veyloramu.com](https://veyloramu.com)
- **İletişim:** `hellonullen@gmail.com`

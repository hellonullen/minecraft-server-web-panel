module.exports = {
  // Panel server port
  port: Number(process.env.PORT) || 3000,

  // Set to false to query live player count from mcstatus.io using server.javaIp
  demoMode: true,

  // Minecraft Server Information
  server: {
    name: "ShardStats MC",
    tagline: "Survival SMP • Skyblock • BedWars • Java & Bedrock 1.21+",
    javaIp: "play.shardstats.com",
    bedrockIp: "play.shardstats.com",
    bedrockPort: 19132,
    version: "1.20.4 – 1.21.4",
    discordUrl: "https://discord.gg/shardstats",
    storeUrl: "#store",
    gamemodes: [
      { name: "Survival SMP", desc: "Custom enchants, player economy, land claims & weekly events.", online: 214 },
      { name: "Skyblock", desc: "Islands, minions, dungeons, and island top cash prizes.", online: 148 },
      { name: "Lifesteal", desc: "Hardcore PvP where every kill steals a heart.", online: 96 },
    ],
    ranks: [
      { name: "VIP", price: "$4.99", color: "#34d399", perks: ["[VIP] Chat Tag", "3x /sethome", "1x Monthly Crate Key", "Priority Queue"] },
      { name: "MVP", price: "$12.99", color: "#38bdf8", perks: ["[MVP] Chat Tag", "7x /sethome", "3x Monthly Crate Keys", "/fly in Lobby & /craft"] },
      { name: "LEGEND", price: "$24.99", color: "#f59e0b", perks: ["[LEGEND] Tag + Glow", "15x /sethome", "5x Monthly Crate Keys", "All Cosmetics & /nick"] },
    ],
  },

  // ShardStats Integration (Get your Server ID & Webhook Secret from https://shardstats.com/dashboard)
  shardstats: {
    serverId: "mc-shardstats-smp",
    bannerTheme: "shard", // "shard" | "gold" | "red" | "light"
    widgetStyle: "emerald", // "emerald" | "gold" | "dark"
    webhookSecret: process.env.SHARDSTATS_WEBHOOK_SECRET || "change-this-webhook-secret",
    voteRewardText: "2x Vote Crate Keys + $2,500",
  },
};

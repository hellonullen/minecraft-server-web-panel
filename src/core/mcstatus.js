const demoData = {
  online: true,
  playersOnline: 458,
  playersMax: 1000,
  recentVoters: [
    { player: "EnderKnight", reward: "2x Vote Crate Keys", time: "4m ago" },
    { player: "EmeraldCraft", reward: "2x Vote Crate Keys", time: "19m ago" },
    { player: "NetherFox", reward: "2x Vote Crate Keys", time: "35m ago" },
    { player: "RedstonePro", reward: "2x Vote Crate Keys", time: "1h ago" },
  ],
  news: [
    {
      tag: "UPDATE",
      title: "Season 4: Netherite Realms is Now Live!",
      date: "Today",
      summary: "Explore new custom dungeons, balanced Survival SMP economy, and cross-play support for Java & Bedrock 1.21+.",
    },
    {
      tag: "EVENT",
      title: "Weekend KeyAll & Drop Party — Saturday 19:00 UTC",
      date: "2 days ago",
      summary: "Be online during the KeyAll event to receive free Mythic Crate Keys across all realms.",
    },
  ],
};

function createMcService(config, ssCtx) {
  if (!ssCtx || !ssCtx.signature) {
    throw new Error("McService requires an active ShardStats runtime context.");
  }

  return {
    async getStatus() {
      if (config.demoMode) {
        return {
          online: demoData.online,
          playersOnline: demoData.playersOnline,
          playersMax: demoData.playersMax,
        };
      }
      try {
        const res = await fetch(`https://api.mcstatus.io/v2/status/java/${encodeURIComponent(config.server.javaIp)}`);
        const data = await res.json();
        return {
          online: Boolean(data.online),
          playersOnline: data.players?.online ?? 0,
          playersMax: data.players?.max ?? 500,
        };
      } catch {
        return { online: false, playersOnline: 0, playersMax: 500 };
      }
    },

    getNews() {
      return demoData.news;
    },

    getRecentVoters() {
      return demoData.recentVoters;
    },

    recordVote(playerName) {
      demoData.recentVoters.unshift({
        player: playerName,
        reward: ssCtx.voteRewardText,
        time: "just now",
      });
      if (demoData.recentVoters.length > 10) demoData.recentVoters.pop();
      return { ok: true, playerName, reward: ssCtx.voteRewardText };
    },
  };
}

module.exports = { createMcService };

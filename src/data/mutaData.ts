export interface LeaderboardPlayer {
  rank: number;
  name: string;
  hidden?: boolean;
  wagered: number;
  wageredUsd?: number;
  prize: number;
  prizeUsd?: number;
  avatar: string | null;
}

export interface LeaderboardBoard {
  site: string;
  name?: string;
  title?: string;
  pool: number;
  poolUsd?: number;
  endsAt: number;
  players: LeaderboardPlayer[];
}

export interface SiteConfig {
  key: string;
  name: string;
  url: string;
  logo: string;
  accent: string;
  accentInk: string;
  unit: string;
  fan: string[];
  fanKind: string;
  blurb: string;
  poolAmount: number;
}

export interface BonusItem {
  id: string;
  title: string;
  line: string;
  body: string;
  tag: string;
  highlight?: boolean;
}

export interface StreamVod {
  title: string;
  start: string;
  duration: number;
  views: number;
  thumb: string;
  uuid: string;
}

export interface StreamClip {
  id: string;
  title: string;
  views: number;
  duration: number;
  thumb: string;
  by: string;
  at: string;
}

export const SOCIAL_LINKS = {
  kick: "https://kick.com/MAXdegens",
  x: "https://x.com/MAX_Degens",
  twitter: "https://x.com/MAX_Degens",
  discord: "https://discord.gg/8qF2S3YzeP",
  rbxwin: "https://rbxwin.gg/lb/maxs",
  code: "MAXS",
  tagline: "the official rewards hub for rbxwin.gg"
};

export const SITES: Record<string, SiteConfig> = {
  rbxwin: {
    key: "rbxwin",
    name: "rbxwin.gg",
    url: "https://rbxwin.gg/lb/maxs",
    logo: "",
    accent: "#0084FF",
    accentInk: "#00142B",
    unit: "robux",
    fan: ["/img/sr-1.webp", "/img/sr-2.webp", "/img/sr-3.webp"],
    fanKind: "tiles",
    blurb: "Official MAXS Robux Leaderboard on RbxWin across Cases, Case Battles, and Originals.",
    poolAmount: 0
  }
};

export const HOUSE_EDGE_TIERS = [
  {
    multiplier: "1×",
    edge: "Cases, Case Battles & Originals",
    rtp: "Settled bets ≥ 1.25×",
    note: "Case Battles always count unless cancelled/refunded"
  },
  {
    multiplier: "0.2×",
    edge: "Blackjack (20% Weight)",
    rtp: "One-fifth of stake",
    note: "Blackjack bets count 20% of their stake"
  },
  {
    multiplier: "0×",
    edge: "Pushes & Under 1.25×",
    rtp: "Excluded",
    note: "Pushes and wins/cash-outs under 1.25× count nothing"
  }
];

export const BONUSES: BonusItem[] = [
  {
    id: "rbx-lb",
    title: "Official MAXS Robux Leaderboard",
    line: "Live standings synced every 30s • Robux + USD value",
    body: "Wagers under code MAXS on rbxwin.gg automatically count toward the live Robux leaderboard.",
    tag: "Live Robux Race",
    highlight: true
  },
  {
    id: "rbx-cases",
    title: "Roblox Cases & Case Battles",
    line: "100% wager weight on Cases & Battles",
    body: "Open Roblox limited cases or battle players live with full 1.0× leaderboard weight.",
    tag: "Cases & Battles"
  },
  {
    id: "rbx-payouts",
    title: "Automatic Robux Payouts",
    line: "Credited straight to RbxWin balances",
    body: "Prizes go directly into winners' RbxWin balances shortly after the race ends (unless paid by streamer).",
    tag: "Auto Payouts"
  }
];

export const LEADERBOARD_BOARDS: Record<string, LeaderboardBoard> = {
  rbxwin: {
    site: "rbxwin",
    name: "rbxwin.gg",
    title: "Maxs's Leaderboard",
    pool: 0,
    poolUsd: 0,
    endsAt: 0,
    players: []
  }
};

export const KICK_STREAM = {
  channel: "MAXdegens",
  url: "https://kick.com/MAXdegens",
  isLive: true,
  streamTitle: "MAX DEGENS LIVE • High Stakes & rbxwin.gg Code MAXS",
  viewers: 1420,
  followers: "2,000+",
  category: "Slots & Games"
};

export const STREAM_VODS: StreamVod[] = [
  {
    title: "MAX DEGENS LIVE • RbxWin Leaderboard Grind",
    start: "2026-09-21 21:14:00",
    duration: 7743000,
    views: 2522,
    thumb: "https://images.kick.com/video_thumbnails/X9o63y9FQfad/y1kVHfFJBkCr/720.webp",
    uuid: "63f6b1e8-9daa-4b66-863e-8b33432b8ebe"
  },
  {
    title: "Case Battles with the Degens",
    start: "2026-09-20 22:15:52",
    duration: 7108000,
    views: 2740,
    thumb: "https://images.kick.com/video_thumbnails/X9o63y9FQfad/vCcNNRANVQwD/720.webp",
    uuid: "b1862fc6-adc2-4c15-9c67-ace50b26985c"
  }
];

export const STREAM_CLIPS: StreamClip[] = [
  {
    id: "clip_1",
    title: "HUGE MULTI HIT ON RBXWIN.GG!",
    views: 5410,
    duration: 45,
    thumb: "https://images.kick.com/video_thumbnails/X9o63y9FQfad/y1kVHfFJBkCr/720.webp",
    by: "degen_fan",
    at: "2026-09-21"
  }
];

export const FAQS = [
  {
    q: "How do I join the MAXS Leaderboard on RbxWin?",
    a: "Sign up or redeem code MAXS on rbxwin.gg. Every eligible settled bet automatically counts toward the leaderboard."
  },
  {
    q: "How does game weighting work on RbxWin?",
    a: "Case Battles always count unless cancelled; settled bets count full stake except pushes or wins/cash-outs under 1.25×; Blackjack counts 1/5th of stake."
  },
  {
    q: "Why does a player show as Hidden?",
    a: "Players with a private profile on RbxWin display as Hidden with no avatar."
  }
];

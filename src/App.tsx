import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  Navigate,
  useLocation
} from "react-router-dom";

export const I = {
  name: "MAX",
  handle: "MAXdegens",
  code: "MAXS",
  kick: "https://kick.com/MAXdegens",
  x: "https://x.com/MAX_Degens",
  xHandle: "@MAX_Degens",
  discord: "https://discord.gg/8qF2S3YzeP",
  rbxwin: "https://rbxwin.gg/lb/maxs",
  rbxwinSite: "https://rbxwin.gg",
  tagline: "Official Community Hub for rbxwin.gg",
  followers: "2,000+"
};

export interface SiteInfo {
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
}

export const Be: Record<string, SiteInfo> = {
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
    blurb:
      "Official MAXS Robux Leaderboard on RbxWin! Open Roblox cases, battle live in Case Battles, and play Upgrader, Mines, Chicken, Keno, Limbo, Coinflip & Blackjack under code MAXS."
  }
};

export const xr = ["rbxwin"];

export const iv = [
  {
    x: "1×",
    edge: "Cases, Case Battles & Originals",
    rtp: "Settled Bets ≥ 1.25×",
    note: "Case Battles always count (unless cancelled); other bets count at ≥ 1.25×"
  },
  {
    x: "0.2×",
    edge: "Blackjack (20% Weight)",
    rtp: "1/5th of Stake",
    note: "Blackjack bets count one-fifth of their settled stake"
  },
  {
    x: "0×",
    edge: "Pushes & Under 1.25×",
    rtp: "Excluded",
    note: "Pushes and wins or cash-outs below 1.25× count nothing"
  },
  {
    x: "Auto",
    edge: "Robux Prize Payouts",
    rtp: "RbxWin Balance",
    note: "Credited automatically after the race ends (unless paid by streamer)"
  }
];

export const av = [
  {
    id: "rbx-lb",
    title: "Official MAXS Robux Leaderboard",
    line: "Live standings synced every 30s • Robux + USD value",
    body: "Every eligible wager made under code MAXS on rbxwin.gg counts automatically toward the live MAXS leaderboard. Climb the top places to claim your share of the Robux prize pool!",
    tag: "Live Robux Race"
  },
  {
    id: "rbx-cases",
    title: "Roblox Cases & Live Case Battles",
    line: "100% wager weight on Case Openings & Battles",
    body: "Unbox Roblox limiteds in Cases or go head-to-head against other players in live Case Battles. Every settled Case Battle counts in full, win or lose (unless cancelled and refunded).",
    tag: "Cases & Battles"
  },
  {
    id: "rbx-originals",
    title: "RbxWin Originals Suite",
    line: "Upgrader • Mines • Chicken • Slide • Keno • Limbo • Coinflip",
    body: "Play fast, provably fair RbxWin Originals under code MAXS. Settled bets count full stake (excluding pushes or wins/cash-outs under 1.25×; Blackjack counts 1/5th of stake).",
    tag: "Originals"
  },
  {
    id: "rbx-payouts",
    title: "Fast Robux Leaderboard Payouts",
    line: "Direct balance credit when the timer ends",
    body: "When RbxWin funds the leaderboard, prizes are credited straight into winners' RbxWin balances shortly after the race ends—no manual claim ticket required!",
    tag: "Auto Payouts"
  },
  {
    id: "rbx-daily",
    title: "RbxWin Rewards & Daily Races",
    line: "Stack site-wide RbxWin rewards on top of Code MAXS",
    body: "Combine your MAXS affiliate leaderboard progress with RbxWin's built-in Rewards hub and Daily Races for extra Robux value on every session.",
    tag: "Daily Perks"
  },
  {
    id: "rbx-community",
    title: "Kick Stream & Discord Giveaways",
    line: "Live code MAXS sessions & community drops",
    body: "Join the MAX Degens Discord and tune into live RbxWin streams on Kick for community events, live case battles, and exclusive viewer giveaways.",
    tag: "Community Drops"
  }
];

export const maxFaq = [
  {
    q: "How do I join the MAXS Leaderboard on RbxWin?",
    a: "Sign up on rbxwin.gg using affiliate code 'MAXS' (or redeem code MAXS on your account). Every eligible bet you settle automatically counts toward our live leaderboard at rbxwin.gg/lb/maxs!"
  },
  {
    q: "How are wagers counted toward the RbxWin leaderboard?",
    a: "A settled bet counts its stake, win or lose. Pushes and wins or cash-outs under 1.25× count nothing. Case Battles always count (win or lose) unless cancelled and refunded. Blackjack counts one-fifth (20%) of its stake."
  },
  {
    q: "What currency are leaderboard wagers and prizes shown in?",
    a: "All RbxWin leaderboard pools, wagers, and prizes are denominated in Robux (R$), with the live US dollar ($) equivalent displayed alongside based on RbxWin's rate."
  },
  {
    q: "How and when are leaderboard prizes paid out?",
    a: "When RbxWin pays the prizes, they go directly into winners' RbxWin balances automatically shortly after the leaderboard ends. If a special event is marked as paid by the streamer, that notice is displayed clearly under the prize pool and paid out by Maxs."
  },
  {
    q: "Why do some players appear as 'Hidden' on the standings?",
    a: "Players who have enabled a private profile on RbxWin appear as 'Hidden' without an avatar to protect their privacy, while their wagered Robux and rank are still tracked accurately."
  },
  {
    q: "How often does the leaderboard update?",
    a: "Standings on RbxWin are refreshed within 30 seconds, and this website syncs automatically every minute with a live second-by-second countdown."
  }
];

export const nr = (e: any, t = 0) =>
  Number(e || 0).toLocaleString("en-US", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  });

export const formatUsd = (val: any, dec = 2) => {
  const num = Number(val || 0);
  return (
    "$" +
    num.toLocaleString("en-US", {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec
    })
  );
};

export interface Player {
  rank: number;
  name: string;
  hidden?: boolean;
  wagered: number;
  wageredUsd?: number;
  prize?: number;
  prizeUsd?: number;
  avatar: string | null;
}

export interface StreamerInfo {
  name: string;
  avatar: string | null;
  kick: string;
  code: string;
  page: string;
}

export interface BoardData {
  site: string;
  name?: string;
  title?: string;
  status?: string;
  live?: boolean;
  paid?: boolean;
  prizesPaidBy?: "rbxwin" | "streamer" | string;
  repeats?: boolean;
  startsAt?: number;
  endsAt: number;
  secondsLeft?: number;
  fetchedAt?: number;
  pool: number;
  poolUsd?: number;
  prizes?: number[];
  currency?: string;
  usdPer1000Robux?: number;
  updatedAt?: string | null;
  refreshSeconds?: number;
  leaderboardId?: string | null;
  streamer?: StreamerInfo;
  players: Player[];
  lastUpdated?: number;
  source?: string;
  apiError?: string;
  loading?: boolean;
}

export const rbxwinBoard: BoardData = {
  site: "rbxwin",
  name: "rbxwin.gg",
  title: "Maxs's Leaderboard",
  status: "live",
  live: false,
  paid: false,
  prizesPaidBy: "rbxwin",
  repeats: true,
  startsAt: 0,
  endsAt: 0,
  secondsLeft: 0,
  fetchedAt: Date.now(),
  pool: 0,
  poolUsd: 0,
  prizes: [],
  currency: "Robux",
  usdPer1000Robux: 10,
  streamer: {
    name: "Maxs",
    avatar: null,
    kick: "MAXdegens",
    code: "MAXS",
    page: "https://rbxwin.gg/lb/maxs"
  },
  players: [],
  loading: true
};

export const cv: Record<string, BoardData> = {
  rbxwin: rbxwinBoard
};

export const dv: any = {
  viewers: 150,
  title: "MAX Degens Live • RbxWin Code MAXS"
};
export const fv = "2,499";

export const pv = [
  {
    title: "MAX Degens High Roller Session • Code MAXS",
    start: "2026-09-18 13:26:22",
    duration: 1997000,
    views: 840,
    thumb: "/img/stream-cover.webp",
    uuid: "84d0a2832137e7ba-max-session-max"
  },
  {
    title: "High Stakes rbxwin.gg Case Battles • Code MAXS",
    start: "2026-09-16 20:15:00",
    duration: 7200000,
    views: 1420,
    thumb: "/img/stream-cover.webp",
    uuid: "max-rbxwin-session-code-maxs"
  },
  {
    title: "Big Case Openings & MAXS Robux Race Grind",
    start: "2026-09-14 18:30:00",
    duration: 5400000,
    views: 1890,
    thumb: "/img/stream-cover.webp",
    uuid: "max-cases-rbxwin-race"
  },
  {
    title: "Weekly Drops & Community Giveaways",
    start: "2026-09-12 19:45:00",
    duration: 6100000,
    views: 2150,
    thumb: "/img/stream-cover.webp",
    uuid: "max-weekly-boosts-drop"
  }
];

export const hv = [
  {
    id: "clip_max_01",
    title: "INSANE MAX WIN ON RBXWIN.GG",
    views: 890,
    duration: 30,
    thumb: "/img/stream-cover.webp",
    by: "MaxDegenMod",
    at: "2026-09-18T14:32:33.680883Z"
  },
  {
    id: "clip_max_02",
    title: "Huge Case Battle Pull • Code MAXS",
    views: 750,
    duration: 29,
    thumb: "/img/stream-cover.webp",
    by: "DegenKing",
    at: "2026-09-16T21:23:19.989461Z"
  },
  {
    id: "clip_max_03",
    title: "Massive rbxwin.gg Upgrader Run",
    views: 620,
    duration: 31,
    thumb: "/img/stream-cover.webp",
    by: "DegenSquad",
    at: "2026-09-14T19:01:15.991442Z"
  }
];

export const mv = {
  live: dv,
  followers: fv,
  vods: pv,
  clips: hv
};

export const Pn = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const au = (e: number) => {
  const t = Math.round(e > 10000 ? e / 1000 : e),
    n = Math.floor(t / 3600),
    r = Math.floor((t % 3600) / 60);
  return n
    ? `${n}:${String(r).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`
    : `${r}:${String(t % 60).padStart(2, "0")}`;
};

export const vv = (e: any) => {
  const t = Date.parse(
      String(e).replace(" ", "T") + (/[zZ+]/.test(String(e).slice(10)) ? "" : "Z")
    ),
    n = Math.max(0, (Date.now() - t) / 1000);
  if (n < 3600) return `${Math.max(1, Math.round(n / 60))}m ago`;
  if (n < 86400) return `${Math.round(n / 3600)}h ago`;
  const r = Math.round(n / 86400);
  return r < 45 ? `${r}d ago` : `${Math.round(r / 30)}mo ago`;
};

let ou: any;

export function gv(e: string) {
  const t = document.getElementById("toast");
  if (t) {
    t.textContent = e;
    t.classList.add("on");
    clearTimeout(ou);
    ou = setTimeout(() => t.classList.remove("on"), 1800);
  }
}

export function yv(c: string = I.code) {
  const e = () => gv(`Code ${c} copied`);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(c).then(e, e);
  } else {
    e();
  }
}

export function wv(e = 1000) {
  const [t, n] = useState(Date.now());
  useEffect(() => {
    const r = setInterval(() => n(Date.now()), e);
    return () => clearInterval(r);
  }, [e]);
  return t;
}

export function xv(e: number) {
  const t = Math.max(0, Math.floor(e / 1000));
  return {
    d: Math.floor(t / 86400),
    h: Math.floor((t % 86400) / 3600),
    m: Math.floor((t % 3600) / 60),
    s: t % 60
  };
}

export function kv() {
  const [e, t] = useState<any>(() => ({ ...mv, snap: true }));
  useEffect(() => {
    let n = false;
    Promise.allSettled([
      fetch("https://kick.com/api/v2/channels/maxdegens").then(r => (r.ok ? r.json() : null)),
      fetch("https://kick.com/api/v2/channels/maxdegens/videos").then(r => (r.ok ? r.json() : null))
    ])
      .then(([chanRes, vidsRes]) => {
        if (n) return;
        const channel = chanRes.status === "fulfilled" ? chanRes.value : null;
        const videos = vidsRes.status === "fulfilled" ? vidsRes.value : null;

        if (channel) {
          const liveInfo = channel.livestream
            ? {
                viewers: channel.livestream.viewer_count || 1,
                title: channel.livestream.session_title || "MAX DEGENS LIVE ON KICK"
              }
            : channel.is_live
            ? { viewers: 100, title: "MAX DEGENS LIVE" }
            : null;

          const realFollowers = channel.followers_count
            ? Number(channel.followers_count).toLocaleString()
            : "2,499+";

          const realVods =
            Array.isArray(videos) && videos.length > 0
              ? videos.map((v: any) => ({
                  title: v.session_title || v.slug || "MAX Kick Stream",
                  start: v.start_time || v.created_at,
                  duration: v.duration || 3600000,
                  views: v.viewer_count || 350,
                  thumb: v.thumbnail?.src || "/img/stream-cover.webp",
                  uuid: v.slug || String(v.id)
                }))
              : mv.vods;

          t((prev: any) => ({
            ...prev,
            live: liveInfo,
            followers: realFollowers,
            vods: realVods,
            snap: false
          }));
        }
      })
      .catch(() => {});
    return () => {
      n = true;
    };
  }, []);
  return e;
}

export function Sv(): {
  boards: Record<string, BoardData>;
  refresh: () => void;
} {
  const [boards, setBoards] = useState<Record<string, BoardData>>(() => ({
    rbxwin: { ...rbxwinBoard, lastUpdated: Date.now() }
  }));

  const fetchBoard = useCallback(() => {
    fetch("/api/leaderboard")
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(l => {
        if (l && Array.isArray(l.players)) {
          const now = Date.now();
          setBoards(prev => ({
            ...prev,
            rbxwin: {
              ...prev.rbxwin,
              ...l,
              site: "rbxwin",
              fetchedAt: now,
              lastUpdated: l.lastUpdated || now,
              players: l.players.map((s: any, u: number) => ({
                ...s,
                rank: s.rank ?? u + 1
              })),
              live: l.status === "live" || Boolean(l.live),
              loading: false
            }
          }));
        }
      })
      .catch(() => {
        setBoards(prev => ({
          ...prev,
          rbxwin: {
            ...prev.rbxwin,
            loading: false
          }
        }));
      });
  }, []);

  useEffect(() => {
    fetchBoard();
    const timer = setInterval(fetchBoard, 60000);
    return () => {
      clearInterval(timer);
    };
  }, [fetchBoard]);

  return { boards, refresh: fetchBoard };
}

export function jv(e?: any) {
  useEffect(() => {
    const t = [...document.querySelectorAll(".rv:not(.in)")];
    if (Pn() || !("IntersectionObserver" in window)) {
      t.forEach(r => r.classList.add("in"));
      return;
    }
    const n = new IntersectionObserver(
      r =>
        r.forEach(l => {
          if (l.isIntersecting) {
            l.target.classList.add("in");
            n.unobserve(l.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    t.forEach(r => n.observe(r));
    return () => n.disconnect();
  }, [e]);
}

export function Io(e = 10) {
  const t = useRef<any>(null);
  useEffect(() => {
    const n = t.current;
    if (!n || Pn() || !window.matchMedia("(hover: hover)").matches) return;
    const r = (i: PointerEvent) => {
      const a = n.getBoundingClientRect(),
        s = (i.clientX - a.left) / a.width - 0.5,
        u = (i.clientY - a.top) / a.height - 0.5;
      n.style.setProperty("--rx", `${(-u * e).toFixed(2)}deg`);
      n.style.setProperty("--ry", `${(s * e).toFixed(2)}deg`);
      n.style.setProperty("--mx", `${((s + 0.5) * 100).toFixed(1)}%`);
      n.style.setProperty("--my", `${((u + 0.5) * 100).toFixed(1)}%`);
    };
    const l = () => {
      n.style.setProperty("--rx", "0deg");
      n.style.setProperty("--ry", "0deg");
    };
    n.addEventListener("pointermove", r);
    n.addEventListener("pointerleave", l);
    return () => {
      n.removeEventListener("pointermove", r);
      n.removeEventListener("pointerleave", l);
    };
  }, [e]);
  return t;
}

export function Ev({ value: e, dec: t = 0 }: { value: number; dec?: number }) {
  const n = useRef<any>(null),
    [r, l] = useState(Pn() ? e : 0);
  useEffect(() => {
    if (Pn()) return l(e);
    const i = n.current;
    if (!i) return;
    let a: number;
    const s = () => {
      const c = performance.now(),
        p = (m: number) => {
          const v = Math.min(1, (m - c) / 1400);
          l(e * (1 - Math.pow(1 - v, 3)));
          if (v < 1) a = requestAnimationFrame(p);
        };
      a = requestAnimationFrame(p);
    };
    const u = new IntersectionObserver(([c]) => {
      if (c.isIntersecting) {
        s();
        u.disconnect();
      }
    });
    u.observe(i);
    return () => {
      u.disconnect();
      cancelAnimationFrame(a);
    };
  }, [e]);
  return <span ref={n}>{nr(r, t)}</span>;
}

export const A = {
  arrow: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  copy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </svg>
  ),
  kick: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 2h6v5h2V5h2V3h2V2h6v7h-2v2h-2v2h2v2h2v7h-6v-1h-2v-2h-2v-2H9v5H3V2Z" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  discord: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.099.245.198.372.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.055c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.211 0 2.176 1.096 2.157 2.42 0 1.333-.955 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.211 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  ),
  play: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7L8 5Z" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  ),
  info: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 11v6M12 7.5v.01" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z" />
    </svg>
  ),
  robux: (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 20.5 7 20.5 17 12 22 3.5 17 3.5 7 12 2" />
      <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" stroke="none" />
    </svg>
  )
};

export function RbxWinBadge({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const fontSize = size === "lg" ? "28px" : size === "sm" ? "13px" : "20px";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: size === "sm" ? "4px" : "6px",
        fontFamily: "var(--fd)",
        fontWeight: 900,
        fontSize,
        letterSpacing: "-0.02em",
        lineHeight: 1
      }}
    >
      <span style={{ color: "#FFFFFF" }}>RBX</span>
      <span style={{ color: "#38BDF8" }}>WIN</span>
    </span>
  );
}

export function MaxDegenFigure({
  className = "",
  alt = "MAX Crown",
  eager
}: {
  className?: string;
  alt?: string;
  eager?: boolean;
}) {
  return (
    <span className={"cat maxdegen-fig " + className}>
      <img
        src="/img/crown.svg"
        alt={alt}
        width="256"
        height="320"
        loading={eager ? "eager" : "lazy"}
        draggable="false"
        style={{
          filter:
            "drop-shadow(0 14px 28px rgba(0, 0, 0, 0.75)) drop-shadow(0 0 35px rgba(247, 201, 72, 0.65))"
        }}
      />
    </span>
  );
}

export function CrownFigure({
  className = "",
  alt = "MAX Crown",
  eager
}: {
  className?: string;
  alt?: string;
  eager?: boolean;
}) {
  return (
    <span className={"cat " + className}>
      <img
        src="/img/crown.svg"
        alt={alt}
        width="256"
        height="320"
        loading={eager ? "eager" : "lazy"}
        draggable="false"
        style={{ filter: "drop-shadow(0 12px 28px rgba(139, 61, 255, 0.45))" }}
      />
    </span>
  );
}

export function PlanetSphere({
  className = "",
  children,
  style
}: {
  className?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <span className={"planet " + className} style={style}>
      <span className="planet-skin" aria-hidden="true" />
      <span className="planet-shade" aria-hidden="true" />
      {children}
    </span>
  );
}

export function Ge({
  v: e,
  unit: t = "robux",
  dec: n = 0,
  count: r,
  usd,
  usdDec = 2
}: {
  v: any;
  unit?: string;
  dec?: number;
  count?: boolean;
  usd?: number | null;
  usdDec?: number;
}) {
  const numVal = Number(e || 0);
  let l: React.ReactNode = r ? <Ev value={numVal} dec={n} /> : nr(numVal, n);

  if (t === "robux") {
    return (
      <span className="money" style={{ gap: "0.22em" }}>
        <span style={{ opacity: 0.92, fontWeight: 800 }}>R$</span>
        {l}
        {usd !== undefined && usd !== null && (
          <small
            style={{
              fontSize: "0.62em",
              opacity: 0.78,
              marginLeft: "0.28em",
              fontWeight: 600
            }}
          >
            ({formatUsd(usd, usdDec)})
          </small>
        )}
      </span>
    );
  }

  if (numVal === 0) {
    l = n === 2 ? "00.00" : "00";
  }

  return t === "gem" ? (
    <span className="money gem">
      <img src="/img/gem.svg" alt="gems" width="16" height="16" />
      {l}
    </span>
  ) : (
    <span className="money">
      {t}
      {l}
    </span>
  );
}

export function Ao({ big: e, code: c }: { big?: boolean; code?: string }) {
  const targetCode = c || I.code;
  return (
    <button
      type="button"
      className={"code-chip" + (e ? " big" : "")}
      onClick={() => yv(targetCode)}
      aria-label={`Copy code ${targetCode}`}
    >
      <span className="cc-k">Code</span>
      <b>{targetCode}</b>
      <span className="cc-i">{A.copy}</span>
    </button>
  );
}

export function Countdown({
  end: e,
  compact: t,
  live,
  board,
  onExpire
}: {
  end?: number;
  compact?: boolean;
  live?: boolean;
  board?: BoardData;
  onExpire?: () => void;
}) {
  const status = board?.status || (live ? "live" : "ended");
  const isCountingStatus = status === "live" || status === "upcoming";

  const computeRemaining = useCallback(() => {
    if (board && typeof board.secondsLeft === "number" && board.fetchedAt) {
      const elapsed = Math.max(0, Math.floor((Date.now() - board.fetchedAt) / 1000));
      return Math.max(0, board.secondsLeft - elapsed);
    }
    const targetEnd = board?.endsAt || e || 0;
    if (targetEnd > Date.now()) {
      return Math.max(0, Math.floor((targetEnd - Date.now()) / 1000));
    }
    return 0;
  }, [board, e]);

  const [rem, setRem] = useState<number>(() => computeRemaining());
  const expiredFiredRef = useRef(false);

  useEffect(() => {
    const initial = computeRemaining();
    setRem(initial);
    expiredFiredRef.current = initial === 0;
  }, [computeRemaining]);

  useEffect(() => {
    if (!isCountingStatus) return;
    const timer = setInterval(() => {
      const left = computeRemaining();
      setRem(left);
      if (left === 0 && !expiredFiredRef.current) {
        expiredFiredRef.current = true;
        if (onExpire) onExpire();
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [isCountingStatus, computeRemaining, onExpire]);

  if (board?.loading) {
    return (
      <span className="cd-soon-plain" style={{ color: "#38bdf8" }}>
        <i className="dot live" /> Syncing RbxWin...
      </span>
    );
  }

  if (status === "paused") {
    if (t) {
      return (
        <span className="cd-soon-plain" style={{ color: "#f7c948" }}>
          <i className="dot" style={{ background: "#f7c948" }} /> Paused
        </span>
      );
    }
    return (
      <div className="cd-soon-wrap">
        <div className="cd-soon-cell">
          <b>Paused</b>
          <small>Leaderboard</small>
        </div>
      </div>
    );
  }

  if (!isCountingStatus || rem <= 0) {
    const label =
      status === "ended"
        ? board?.paid
          ? "Ended · Paid"
          : "Ended"
        : "RbxWin Leaderboard";

    if (t) {
      return (
        <span className="cd-soon-plain" aria-label={label} style={{ color: "#38bdf8" }}>
          <i className="dot pulse" /> {label}
        </span>
      );
    }
    return (
      <div className="cd-soon-wrap">
        <div className="cd-soon-cell">
          <b>{label}</b>
          <small>Code MAXS</small>
        </div>
      </div>
    );
  }

  const d = Math.floor(rem / 86400);
  const h = Math.floor((rem % 86400) / 3600);
  const m = Math.floor((rem % 3600) / 60);
  const s = rem % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  if (t) {
    const prefix = status === "upcoming" ? "Starts in " : "";
    return (
      <span className="cd-soon-plain" style={{ color: "#38bdf8" }}>
        <i className="dot live" /> {prefix}
        {d}d {pad(h)}h {pad(m)}m {pad(s)}s{status === "live" ? " left" : ""}
      </span>
    );
  }

  return (
    <div
      className="cd-big"
      role="timer"
      aria-label={status === "upcoming" ? "Starts in countdown" : "Ends in countdown"}
    >
      <div className="cd-cell">
        <b>{pad(d)}</b>
        <small>Days</small>
      </div>
      <span className="cd-sep">:</span>
      <div className="cd-cell">
        <b>{pad(h)}</b>
        <small>Hours</small>
      </div>
      <span className="cd-sep">:</span>
      <div className="cd-cell">
        <b>{pad(m)}</b>
        <small>Mins</small>
      </div>
      <span className="cd-sep">:</span>
      <div className="cd-cell">
        <b>{pad(s)}</b>
        <small>Secs</small>
      </div>
    </div>
  );
}

export function Nv() {
  const e = useRef<any>(null);
  useEffect(() => {
    const t = e.current;
    if (!t) return;
    const n = t.getContext("2d", { alpha: true });
    if (!n) return;
    const r = Pn();
    let l: number,
      i: number,
      a: number,
      s: any[] = [],
      u: any[] = [],
      c: number,
      p: any = null,
      m = performance.now();

    const v = () => {
      a = Math.min(1.25, window.devicePixelRatio || 1);
      l = t.width = Math.floor(innerWidth * a);
      i = t.height = Math.floor(innerHeight * a);
      t.style.width = innerWidth + "px";
      t.style.height = innerHeight + "px";
      const k = Math.min(45, Math.round((innerWidth * innerHeight) / 22000));
      s = Array.from({ length: k }, () => ({
        x: Math.random() * l,
        y: Math.random() * i,
        r: Math.max(1, (Math.random() * 1.2 + 0.3) * a),
        p: Math.random() * Math.PI * 2,
        z: Math.random() * 0.5 + 0.2,
        hue: Math.random() < 0.2 ? 270 : Math.random() < 0.1 ? 150 : 0
      }));
      u = [];
    };

    v();
    window.addEventListener("resize", v, { passive: true });

    const y = (k: number) => {
      const E = Math.min(40, k - m);
      m = k;
      n.clearRect(0, 0, l, i);
      const f = window.scrollY * a;

      for (let idx = 0; idx < s.length; idx++) {
        const d = s[idx];
        const h = 0.35 + 0.65 * Math.abs(Math.sin(d.p + k * 0.0009 * d.z * 2)),
          w = (((d.y - f * d.z * 0.2) % i) + i) % i;
        n.globalAlpha = r ? 0.6 : h;
        n.fillStyle =
          d.hue === 270 ? "#c9a6ff" : d.hue === 150 ? "#34d399" : "#ffffff";
        n.fillRect(d.x, w, d.r, d.r);
      }

      if (!r) {
        if (u.length < 15 && Math.random() < 0.12) {
          u.push({
            x: Math.random() * l,
            y: i + 10,
            r: (Math.random() * 1.8 + 0.8) * a,
            vy: (Math.random() * 0.45 + 0.2) * a,
            vx: (Math.random() - 0.5) * 0.25 * a,
            a: Math.random() * 0.5 + 0.2
          });
        }
        for (let d = u.length - 1; d >= 0; d--) {
          const h = u[d];
          h.y -= h.vy * (E / 16);
          h.x += h.vx * (E / 16);
          h.r -= 0.003 * a * (E / 16);
          if (h.r <= 0.2 || h.y < -10) {
            u.splice(d, 1);
            continue;
          }
          n.globalAlpha = h.a;
          n.fillStyle = "#8b3dff";
          n.fillRect(h.x, h.y, h.r, h.r);
        }
        if (!p && Math.random() < 0.002) {
          p = {
            x: Math.random() * l * 0.7 + l * 0.2,
            y: Math.random() * i * 0.35,
            l: 0
          };
        }
        if (p) {
          p.l += E * 0.9 * a;
          const d = 130 * a,
            h = p.x - p.l,
            w = p.y + p.l * 0.45;
          n.globalAlpha = 0.75;
          n.strokeStyle = "rgba(200, 180, 255, 0.6)";
          n.lineWidth = 1.4 * a;
          n.beginPath();
          n.moveTo(h, w);
          n.lineTo(h + d, w - d * 0.45);
          n.stroke();
          if (p.l > l * 0.6) p = null;
        }
      }
      n.globalAlpha = 1;
      if (!r) c = requestAnimationFrame(y);
    };

    c = requestAnimationFrame(y);

    const x = () => {
      cancelAnimationFrame(c);
      if (!document.hidden && !r) {
        m = performance.now();
        c = requestAnimationFrame(y);
      }
    };

    document.addEventListener("visibilitychange", x);
    return () => {
      cancelAnimationFrame(c);
      window.removeEventListener("resize", v);
      document.removeEventListener("visibilitychange", x);
    };
  }, []);

  return (
    <div className="space" aria-hidden="true">
      <canvas ref={e} />
      <span className="neb n1" />
      <span className="neb n2" />
    </div>
  );
}

export function Cv() {
  return false;
}

export function Pv() {
  const [mounted, setMounted] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.add("intro-lock");

    const outTimer = setTimeout(() => {
      setLeaving(true);
    }, 3200);

    const endTimer = setTimeout(() => {
      document.documentElement.classList.remove("intro-lock");
      setMounted(false);
    }, 3900);

    return () => {
      clearTimeout(outTimer);
      clearTimeout(endTimer);
      document.documentElement.classList.remove("intro-lock");
    };
  }, [mounted]);

  const handleSkip = () => {
    setLeaving(true);
    setTimeout(() => {
      document.documentElement.classList.remove("intro-lock");
      setMounted(false);
    }, 650);
  };

  if (!mounted) return null;

  return (
    <div
      className={"intro" + (leaving ? " out" : "")}
      role="dialog"
      aria-label="Welcome to MAX"
    >
      <div className="warp" aria-hidden="true">
        {Array.from({ length: 32 }).map((_, i) => (
          <i
            key={i}
            style={
              {
                "--a": `${i * 11.25}deg`,
                "--d": `${((i % 8) * 0.12).toFixed(2)}s`
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="intro-word" aria-label="MAX DEGENS">
        {"MAX DEGENS".split("").map((c, i) => (
          <span key={i} style={{ "--i": i } as React.CSSProperties}>
            {c === " " ? "\u00A0" : c}
          </span>
        ))}
      </div>

      <div className="intro-stage">
        <PlanetSphere className="intro-planet" />
        <div className="intro-max-emblem">
          <img
            src="/img/max-wordmark-tight.png"
            alt="MAX"
            width="781"
            height="512"
            style={{
              width: "100%",
              height: "auto",
              aspectRatio: "781 / 512",
              filter:
                "drop-shadow(0 16px 32px rgba(0,0,0,.85)) drop-shadow(0 0 45px rgba(139,61,255,.7)) drop-shadow(0 0 20px rgba(34,227,154,.4))"
            }}
          />
        </div>
      </div>

      <div className="intro-sub">OFFICIAL MAX DEGENS COMMUNITY HUB</div>

      <button
        type="button"
        className="intro-skip"
        onClick={handleSkip}
        aria-label="Skip Intro Animation"
      >
        Skip ✕
      </button>
    </div>
  );
}

export function SideMenu({
  isOpen,
  onClose,
  live,
  code
}: {
  isOpen: boolean;
  onClose: () => void;
  live?: boolean;
  code?: string;
}) {
  const loc = useLocation();
  const activeCode = code || I.code;

  useEffect(() => {
    onClose();
  }, [loc.pathname]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const copyCode = (c: string = activeCode) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(c);
    }
    gv(`Code ${c} copied!`);
  };

  return (
    <>
      <div
        className={"side-drawer-backdrop" + (isOpen ? " open" : "")}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={"side-drawer" + (isOpen ? " open" : "")}
        aria-label="Side Navigation Menu"
      >
        <div className="side-drawer-header">
          <Link to="/" className="brand" onClick={onClose} aria-label="MAX Home">
            <span className="brand-cat" style={{ display: "flex", alignItems: "center" }}>
              <img src="/img/crown-sm.svg" alt="MAX" width="28" height="28" />
            </span>
            <span className="brand-w">MAX</span>
          </Link>
          <button
            type="button"
            className="side-drawer-close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <nav className="side-nav-list" aria-label="Sidebar Links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => "side-nav-item" + (isActive ? " active" : "")}
            onClick={onClose}
          >
            <span className="side-nav-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </span>
            <div className="side-nav-content">
              <span className="side-nav-title">Home</span>
              <span className="side-nav-desc">Cosmic Headquarters</span>
            </div>
          </NavLink>

          <NavLink
            to="/leaderboard"
            className={({ isActive }) => "side-nav-item" + (isActive ? " active" : "")}
            onClick={onClose}
          >
            <span className="side-nav-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="7" />
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
              </svg>
            </span>
            <div className="side-nav-content">
              <span className="side-nav-title">
                Leaderboard
                <span className="cd-soon" style={{ fontSize: "11px", background: "rgba(0,132,255,0.2)", color: "#38bdf8" }}>Live</span>
              </span>
              <span className="side-nav-desc">RbxWin Live Robux Race</span>
            </div>
          </NavLink>

          <NavLink
            to="/rewards"
            className={({ isActive }) => "side-nav-item" + (isActive ? " active" : "")}
            onClick={onClose}
          >
            <span className="side-nav-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 12 20 22 4 22 4 12" />
                <rect x="2" y="7" width="20" height="5" />
                <line x1="12" y1="22" x2="12" y2="7" />
              </svg>
            </span>
            <div className="side-nav-content">
              <span className="side-nav-title">
                Rewards & Bonuses
                <em className="new" style={{ background: "linear-gradient(135deg,#0084FF,#FF2453)", color: "#FFFFFF" }}>VIP Hub</em>
              </span>
              <span className="side-nav-desc">RbxWin Perks, Cases & Battles</span>
            </div>
          </NavLink>

          <a
            href={I.kick}
            target="_blank"
            rel="noreferrer"
            className="side-nav-item"
          >
            <span className="side-nav-icon" style={{ color: "#53fc18" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 3h5v5h3V5h4V3h4v8h-3v3h3v8h-4v-2h-4v-3H9v5H4V3z" />
              </svg>
            </span>
            <div className="side-nav-content">
              <span className="side-nav-title">
                Kick Stream
                {live ? (
                  <span className="live-inline" style={{ fontSize: "11px" }}>
                    <i className="dot" /> LIVE
                  </span>
                ) : (
                  <span style={{ fontSize: "11px", color: "var(--dim)" }}>Follow</span>
                )}
              </span>
              <span className="side-nav-desc">kick.com/{I.handle}</span>
            </div>
          </a>
        </nav>

        <div className="side-quick-card" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <RbxWinBadge size="sm" />
              </span>
              <span style={{ fontSize: "10px", background: "#0084FF", color: "#fff", padding: "2px 7px", borderRadius: 4, fontWeight: 800 }}>
                ROBUX RACE
              </span>
            </div>
            <button
              type="button"
              className="side-code-btn"
              onClick={() => copyCode(activeCode)}
              aria-label={`Copy code ${activeCode}`}
              style={{ width: "100%", marginBottom: "8px" }}
            >
              <span>
                <span style={{ fontSize: "10px", opacity: 0.7, textTransform: "uppercase", display: "block" }}>Code</span>
                <b style={{ color: "#38bdf8" }}>{activeCode}</b>
              </span>
              <span className="code-copy-pill" style={{ background: "rgba(0,132,255,0.25)", color: "#38bdf8", padding: "3px 8px", borderRadius: 6, fontSize: "11px" }}>
                Copy {A.copy}
              </span>
            </button>
            <a
              className="side-betzone-btn"
              href={I.rbxwin}
              target="_blank"
              rel="noreferrer"
              style={{ background: "linear-gradient(135deg, #0084FF, #38BDF8)", color: "#fff", display: "flex", textAlign: "center", padding: "8px", borderRadius: "8px", fontSize: "12px", fontWeight: 700 }}
            >
              Play on rbxwin.gg {A.arrow}
            </a>
          </div>

          <div className="side-social-row" style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 6 }}>
            <a
              href={I.kick}
              target="_blank"
              rel="noreferrer"
              style={{ display: "grid", placeItems: "center", width: 38, height: 38, borderRadius: 10, border: "1px solid var(--line)", color: "var(--mute)" }}
              aria-label="Kick"
            >
              {A.kick}
            </a>
            <a
              href={I.x}
              target="_blank"
              rel="noreferrer"
              style={{ display: "grid", placeItems: "center", width: 38, height: 38, borderRadius: 10, border: "1px solid var(--line)", color: "var(--mute)" }}
              aria-label="X"
            >
              {A.x}
            </a>
            <a
              href={I.discord}
              target="_blank"
              rel="noreferrer"
              style={{ display: "grid", placeItems: "center", width: 38, height: 38, borderRadius: 10, border: "1px solid var(--line)", color: "var(--mute)" }}
              aria-label="Discord"
            >
              {A.discord}
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}

export function Rv({ live: e, code }: { live?: boolean; code?: string }) {
  const [sideOpen, setSideOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const a = () => setScrolled(window.scrollY > 24);
    a();
    window.addEventListener("scroll", a, { passive: true });
    return () => window.removeEventListener("scroll", a);
  }, []);

  return (
    <>
      <header className={"nav" + (scrolled ? " solid" : "")}>
        <div className="nav-in">
          <Link to="/" className="brand" aria-label="MAX home">
            <span className="brand-cat" style={{ display: "flex", alignItems: "center" }}>
              <img src="/img/crown-sm.svg" alt="MAX" width="32" height="32" />
            </span>
            <span className="brand-w">MAX</span>
          </Link>
          <nav className="nav-links" aria-label="Main">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink
              to="/leaderboard"
              className={() => (loc.pathname.startsWith("/leaderboard") ? "active" : "")}
            >
              Leaderboard
            </NavLink>
            <NavLink to="/rewards">
              Rewards <em className="new" style={{ background: "linear-gradient(135deg,#0084FF,#FF2453)", color: "#FFFFFF" }}>VIP Hub</em>
            </NavLink>
          </nav>
          <div className="nav-r">
            <a
              className={"live-pill" + (e ? " on" : "")}
              href={I.kick}
              target="_blank"
              rel="noreferrer"
            >
              <i className="dot" />
              {e ? "Live" : "Kick"}
            </a>
            <Ao code={code} />
            <button
              type="button"
              className="menu-option-btn"
              aria-label="Open Navigation Options"
              onClick={() => setSideOpen(true)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <SideMenu isOpen={sideOpen} onClose={() => setSideOpen(false)} live={e} code={code} />
    </>
  );
}

export function _v() {
  return (
    <footer className="foot">
      <div className="shell foot-in">
        <div className="foot-brand">
          <Link to="/" className="brand">
            <span className="brand-cat" style={{ display: "flex", alignItems: "center" }}>
              <img
                src="/img/crown-sm.svg"
                alt="MAX"
                width="32"
                height="32"
                loading="lazy"
              />
            </span>
            <span className="brand-w">MAX</span>
          </Link>
          <p>
            Official rbxwin.gg partner hub with code <b>MAXS</b>: compete on the live Robux leaderboard across Cases, Case Battles, and RbxWin Originals.{" "}
            {I.tagline}
          </p>
          <div className="socials-mini">
            <a href={I.kick} target="_blank" rel="noreferrer" aria-label="Kick">
              {A.kick}
            </a>
            <a href={I.x} target="_blank" rel="noreferrer" aria-label="X">
              {A.x}
            </a>
            <a href={I.discord} target="_blank" rel="noreferrer" aria-label="Discord">
              {A.discord}
            </a>
          </div>
        </div>
        <div className="foot-col">
          <span>Pages</span>
          <Link to="/">Home</Link>
          <Link to="/leaderboard">Leaderboard</Link>
          <Link to="/rewards">VIP Rewards</Link>
        </div>
        <div className="foot-col">
          <span>Partner Hub</span>
          <a href={I.rbxwin} target="_blank" rel="noreferrer" style={{ color: "#38bdf8", fontWeight: 700 }}>
            rbxwin.gg (Code MAXS)
          </a>
          <a href={I.rbxwin} target="_blank" rel="noreferrer">
            MAXS Leaderboard Page
          </a>
        </div>
        <div className="foot-col">
          <span>Connect</span>
          <a href={I.kick} target="_blank" rel="noreferrer">
            Kick stream
          </a>
          <a href={I.x} target="_blank" rel="noreferrer">
            X ({I.followers})
          </a>
          <a href={I.discord} target="_blank" rel="noreferrer">
            Discord ({I.discord.replace("https://", "")})
          </a>
        </div>
        <div className="foot-aware">
          <b>Responsible Gaming</b>
          <p>
            Gaming can be addictive and may lead to financial problems. Only play for fun and with what you can afford to lose. 24/7 Problem Gambling Helpline: 1-800-522-4700. 18+. Not affiliated with or endorsed by Roblox Corporation.
          </p>
        </div>
      </div>
      <div className="foot-bar">
        <div className="shell foot-bar-in">
          <small>© COPYRIGHT {new Date().getFullYear()} MAX. We do not take responsibility for any losses on third-party sites linked or promoted. As a player, you are responsible for your play.</small>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", flexShrink: 0 }}>
            <small style={{ color: "var(--mute)", opacity: 0.85, fontSize: "12px", letterSpacing: "0.03em" }}>
              Created by <span style={{ color: "var(--v2)", fontWeight: 700 }}>warrior0g</span>
            </small>
            <small className="tnum" style={{ color: "#38bdf8" }}>Code MAXS · rbxwin.gg</small>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function _r({
  kicker: e,
  title: t,
  glow: n,
  children: r,
  center: l
}: {
  kicker?: React.ReactNode;
  title?: string;
  glow?: string;
  children?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div className={"sec-head rv" + (l ? " center" : "")}>
      {e && <span className="kicker">{e}</span>}
      <h2>
        {t} {n && <span className="glow-t">{n}</span>}
      </h2>
      {r && <p>{r}</p>}
    </div>
  );
}

export function Lv() {
  const e = Io(8);

  return (
    <div className="stage" ref={e}>
      <span className="halo" aria-hidden="true" />
      <div className="stage-3d">
        <PlanetSphere className="hero-planet" />
        <div className="orbit" aria-hidden="true">
          <span className="orbit-line" />
          <span className="orbit-line o2" />
        </div>
        <div className="hero-max-planet-container">
          <div className="hero-max-planet-badge">
            <img
              src="/img/max-wordmark-tight.png"
              alt="MAX"
              className="hero-max-planet-img"
              loading="eager"
              draggable="false"
            />
          </div>
        </div>
        <div className="float gem g1" style={{ width: "64px", filter: "drop-shadow(0 0 18px rgba(0,132,255,0.8))" }}>
          <img src="/img/sr-1.webp" alt="RbxWin Case" style={{ width: "100%", height: "auto", objectFit: "contain", borderRadius: "10px" }} />
        </div>
        <div className="float gem g2" style={{ width: "54px", filter: "drop-shadow(0 0 18px rgba(0,132,255,0.8))" }}>
          <img src="/img/gem.svg" alt="Gem" style={{ width: "100%", height: "auto", objectFit: "contain" }} />
        </div>
        <div className="float gem g3" style={{ width: "64px", filter: "drop-shadow(0 0 18px rgba(56,189,248,0.8))", position: "absolute", top: "15%", right: "8%" }}>
          <img src="/img/sr-2.webp" alt="RbxWin Battle" style={{ width: "100%", height: "auto", objectFit: "contain", borderRadius: "10px" }} />
        </div>
        <div className="float gem g4" style={{ width: "60px", filter: "drop-shadow(0 0 18px rgba(56,189,248,0.8))", position: "absolute", bottom: "15%", left: "8%" }}>
          <img src="/img/sr-3.webp" alt="RbxWin Originals" style={{ width: "100%", height: "auto", objectFit: "contain", borderRadius: "10px" }} />
        </div>
        <span className="float chip c1" aria-hidden="true">
          M
        </span>
        <span className="float chip c2" aria-hidden="true">
          ✦
        </span>
      </div>
    </div>
  );
}

export function Tv({
  boards: e,
  live: t,
  onExpire
}: {
  boards: Record<string, BoardData>;
  live?: boolean;
  onExpire?: () => void;
}) {
  const b = e.rbxwin || rbxwinBoard;
  const code = b.streamer?.code || I.code;
  const pageUrl = b.streamer?.page || I.rbxwin;

  return (
    <section className="hero">
      <div className="shell hero-in">
        <div className="hero-copy">
          <h1>
            <span className="h1-b">
              <em>Degens Vault</em>
            </span>
          </h1>
          <p className="lead">
            The official <b>RbxWin</b> community & leaderboard hub for <b>MaxDegens</b>.
          </p>
          <div className="hero-cta" style={{ flexWrap: "wrap", gap: "10px" }}>
            <Ao big={true} code={code} />
            <a
              className="btn primary"
              href={pageUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                background: "linear-gradient(135deg, #0084FF 0%, #38BDF8 60%, #E5FE00 100%)",
                color: "#041527",
                fontWeight: 800
              }}
            >
              Play on rbxwin.gg {A.arrow}
            </a>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>RbxWin Prize Pool</dt>
              <dd style={{ color: "#38bdf8" }}>
                {b.pool > 0 ? (
                  <Ge v={b.pool} unit="robux" usd={b.poolUsd} usdDec={0} />
                ) : (
                  "Live Robux Pool"
                )}
              </dd>
            </div>
            <div>
              <dt>Affiliate Code</dt>
              <dd>
                {code} <small style={{ fontSize: "12px", color: "var(--mint)" }}>rbxwin.gg</small>
              </dd>
            </div>
            <div>
              <dt>Leaderboard Status</dt>
              <dd style={{ color: "#38bdf8", fontSize: "15px" }}>
                <Countdown board={b} compact={true} onExpire={onExpire} />
              </dd>
            </div>
            <div>
              <dt>Kick Stream</dt>
              <dd>
                {t ? (
                  <a className="live-inline" href={I.kick} target="_blank" rel="noreferrer">
                    <i className="dot" /> Live now
                  </a>
                ) : (
                  <a href={I.kick} target="_blank" rel="noreferrer">
                    kick.com/{I.handle}
                  </a>
                )}
              </dd>
            </div>
          </dl>
        </div>
        <Lv />
      </div>
    </section>
  );
}

export function Mv() {
  const e = [
      "rbxwin.gg: Code MAXS · Official Partner",
      "Live MAXS Robux Leaderboard (USD Equivalent Tracked)",
      "Open Roblox Cases & Live Case Battles",
      "Play Upgrader · Mines · Chicken · Keno · Limbo · Coinflip · Blackjack",
      "Standings Updated Every 30 Seconds",
      "Automatic Robux Leaderboard Payouts",
      "Kick Stream Live: kick.com/MAXdegens",
      "Discord Community: discord.gg/8qF2S3YzeP"
    ],
    t = (
      <span className="mq-row">
        {e.map(n => (
          <span key={n}>
            {n} <i>✦</i>
          </span>
        ))}
      </span>
    );
  return (
    <div className="marquee" aria-label={e.join(" · ")}>
      <div className="mq-track" aria-hidden="true">
        {t}
        {t}
      </div>
    </div>
  );
}

export function WorldCard({
  s: e,
  board: t,
  onExpire
}: {
  s: SiteInfo;
  board: BoardData;
  onExpire?: () => void;
}) {
  const n = Io(9);
  const b = t || cv.rbxwin || rbxwinBoard;
  const pageUrl = b.streamer?.page || e.url;

  return (
    <article
      className={"world rv fan-" + e.fanKind}
      style={{ "--ac": e.accent, "--ac-ink": e.accentInk } as React.CSSProperties}
      ref={n}
    >
      <div className="world-in">
        <div className="fan" aria-hidden="true">
          {e.fan.map((r, l) => (
            <span key={l} className={"fan-card f" + (l + 1)}>
              <img src={r} alt="" loading="lazy" />
            </span>
          ))}
        </div>
        {e.logo ? (
          <img className="world-logo" src={e.logo} alt={e.name} loading="lazy" />
        ) : (
          <div style={{ height: "48px", display: "flex", alignItems: "center" }}>
            <RbxWinBadge size="lg" />
          </div>
        )}
        <p className="world-blurb">{e.blurb}</p>
        <div className="world-pool">
          <span>{b.title || "MAXS Robux Leaderboard"}</span>
          <b>
            {b.pool > 0 ? (
              <Ge v={b.pool} unit="robux" usd={b.poolUsd} usdDec={2} />
            ) : (
              "Live Race"
            )}
          </b>
          <small>
            <Countdown board={b} compact={true} onExpire={onExpire} />
          </small>
        </div>
        <div className="world-act">
          <a className="btn solid" href={pageUrl} target="_blank" rel="noreferrer">
            Play Now
          </a>
          <Link className="btn line" to="/leaderboard">
            Board {A.arrow}
          </Link>
        </div>
      </div>
    </article>
  );
}

export function Dv({
  boards: e,
  onExpire
}: {
  boards: Record<string, BoardData>;
  onExpire?: () => void;
}) {
  return (
    <section className="section" id="worlds">
      <div className="shell">
        <_r kicker="Partner Platform" title="MaxDegens" glow="Vault" center={true}>
          Official RbxWin partner leaderboard & rewards hub.
        </_r>
        <div
          className="worlds"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(280px, 520px)",
            justifyContent: "center",
            gap: "24px",
            width: "100%",
            maxWidth: "1000px",
            margin: "0 auto"
          }}
        >
          <WorldCard s={Be.rbxwin} board={e.rbxwin || rbxwinBoard} onExpire={onExpire} />
        </div>
      </div>
    </section>
  );
}

export function Qd({ p: e, size: t = 40 }: { p: Player; size?: number }) {
  const [n, r] = useState(false);
  if (e.avatar && !n && !e.hidden) {
    return (
      <img
        className="ava"
        src={e.avatar}
        alt=""
        width={t}
        height={t}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => r(true)}
      />
    );
  }
  const l =
    [...(e.name || "?")].reduce((i, a) => i + a.charCodeAt(0), 0) % 360;
  return (
    <span
      className="ava ava-gen"
      style={{ "--h": l, width: t, height: t } as React.CSSProperties}
      aria-hidden="true"
    >
      {e.hidden
        ? "?"
        : e.name.replace(/[^a-z0-9]/gi, "").slice(0, 1).toUpperCase() || "?"}
    </span>
  );
}

export function Kd({ board: e }: { board: BoardData; s: SiteInfo }) {
  const players = e.players || [];
  const code = e.streamer?.code || I.code;

  if (players.length === 0) {
    return (
      <div className="podium rv" style={{ justifyContent: "center", padding: "30px 20px", gridTemplateColumns: "1fr" }}>
        <div
          style={{
            background: "rgba(10, 22, 40, 0.7)",
            border: "1px dashed rgba(0, 132, 255, 0.35)",
            borderRadius: "16px",
            padding: "24px 32px",
            textAlign: "center",
            maxWidth: "500px",
            margin: "0 auto"
          }}
        >
          <h4 style={{ margin: "0 0 6px", color: "#fff", fontSize: "16px" }}>
            {e.loading
              ? "Loading RbxWin Standings..."
              : e.status === "upcoming"
              ? "Upcoming RbxWin Leaderboard"
              : "No Wagers Recorded Yet"}
          </h4>
          <p style={{ margin: 0, color: "var(--mute)", fontSize: "13px", lineHeight: 1.5 }}>
            {e.apiError && e.status === "unconfigured"
              ? "Leaderboard sync will activate automatically once RBXWIN_API_KEY is configured."
              : e.apiError && (e.status === "auth_error" || e.status === "no_active_leaderboard")
              ? e.apiError
              : (
                <>
                  Standings sync live with <b>rbxwin.gg</b> every 30 seconds. Wager under code <b>{code}</b> to claim #1!
                </>
              )}
          </p>
        </div>
      </div>
    );
  }

  const [n, r, l] = players;
  const usdPer1000 = e.usdPer1000Robux || 10;
  const renderSeat = (a: Player | undefined, s: number) => {
    if (!a) {
      const slotPrize = Number(e.prizes?.[s - 1] ?? 0);
      const slotPrizeUsd =
        slotPrize > 0 ? Number(((slotPrize / 1000) * usdPer1000).toFixed(2)) : null;
      return (
        <div key={s} className={"seat seat-open p" + s}>
          <div className="seat-orb">
            <PlanetSphere className="seat-planet">
              <Qd p={{ rank: s, name: "?", hidden: true, wagered: 0, avatar: null }} size={64} />
            </PlanetSphere>
            <span className="seat-n">{s}</span>
          </div>
          <b className="seat-name" style={{ color: "var(--mute)" }}>
            Open Spot
          </b>
          <span className="seat-w">
            <small>Wagered</small>
            <Ge v={0} unit="robux" dec={0} />
            <small style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: 0, textTransform: "none" }}>
              {formatUsd(0, 2)}
            </small>
          </span>
          <span className="seat-prize">
            {slotPrize > 0 ? (
              <Ge v={slotPrize} unit="robux" dec={0} usd={slotPrizeUsd} usdDec={0} />
            ) : (
              "Unclaimed"
            )}
          </span>
        </div>
      );
    }

    return (
      <div key={s} className={"seat p" + s}>
        <div className="seat-orb">
          <PlanetSphere className="seat-planet">
            <Qd p={a} size={s === 1 ? 84 : 64} />
          </PlanetSphere>
          {s === 1 && (
            <svg className="crown" viewBox="0 0 64 44" aria-hidden="true">
              <path fill="currentColor" d="M4 12l14 12L32 2l14 22 14-12-6 28H10L4 12Z" />
              <circle cx="4" cy="12" r="4" fill="currentColor" />
              <circle cx="32" cy="3" r="4" fill="currentColor" />
              <circle cx="60" cy="12" r="4" fill="currentColor" />
            </svg>
          )}
          <span className="seat-n">{s}</span>
        </div>
        <b className="seat-name" title={a.name}>
          {a.name}
        </b>
        <span className="seat-w">
          <small>Wagered</small>
          <Ge v={a.wagered} unit="robux" dec={0} />
          {a.wageredUsd !== undefined && (
            <small style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: 0, textTransform: "none" }}>
              {formatUsd(a.wageredUsd, 2)}
            </small>
          )}
        </span>
        <span className="seat-prize">
          <Ge v={a.prize || 0} unit="robux" dec={0} usd={(a.prize || 0) > 0 ? a.prizeUsd : null} usdDec={0} />
        </span>
      </div>
    );
  };

  return (
    <div className="podium rv">
      {renderSeat(r, 2)}
      {renderSeat(n, 1)}
      {renderSeat(l, 3)}
    </div>
  );
}

export function Fv({
  board: e,
  onExpire
}: {
  board: BoardData;
  onExpire?: () => void;
}) {
  const t = Be.rbxwin;
  const b = e || cv.rbxwin || rbxwinBoard;
  const code = b.streamer?.code || I.code;
  const streamerName = b.streamer?.name || "Maxs";

  return (
    <section className="section peek">
      <div className="shell">
        <_r
          kicker={
            <>
              <RbxWinBadge size="sm" /> · {b.title || "OFFICIAL MAXS LEADERBOARD"}
            </>
          }
          title="RbxWin"
          glow="Leaderboard"
          center={true}
        >
          Tracked live on <b>rbxwin.gg</b> in Robux (with USD equivalents). Play Cases, Case Battles, and Originals under code <b>{code}</b> to compete for the top spots!
          {b.prizesPaidBy === "streamer" && (
            <>
              {" "}
              <b style={{ color: "#f7c948" }}>
                Prizes are paid by {streamerName}, not by RbxWin.
              </b>
            </>
          )}
        </_r>
        <Kd board={b} s={t} />
        <div className="peek-cta rv">
          <Countdown board={b} onExpire={onExpire} />
          <Link className="btn primary" to="/leaderboard">
            Full RbxWin Leaderboard {A.arrow}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Ov() {
  return (
    <section className="section">
      <div className="shell">
        <Link to="/rewards" className="teaser rv">
          <div className="teaser-cat">
            <span className="ring-wave w1" />
            <span className="ring-wave w2" />
            <CrownFigure className="call-cat" />
            <span className="phone">{A.phone}</span>
          </div>
          <div className="teaser-copy">
            <span className="kicker">Community Exclusive · Code MAXS</span>
            <h2>
              RbxWin Perks & Race? <span className="glow-t">Play with MAXS!</span>
            </h2>
            <p>
              Compete on the live RbxWin Robux Leaderboard across Roblox Cases, Case Battles, and Originals under code MAXS, plus join our Discord & Kick giveaways.
            </p>
            <span className="btn primary">See all rewards {A.arrow}</span>
          </div>
        </Link>
      </div>
    </section>
  );
}

export function Iv({ kick: e }: { kick: any }) {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="section" id="stream">
      <div className="shell">
        <_r
          kicker="KICK.COM/MAXDEGENS"
          title="Tune into"
          glow="the MAX stream"
        >
          High stakes RbxWin sessions, live case battles, big upgrades and weekly giveaways.
          Hang in chat, play under code MAXS, grab your share.
        </_r>

        <div className="stream-grid rv">
          <div className={"player" + (e.live ? " is-live" : "")}>
            {playing ? (
              <iframe
                src={`https://player.kick.com/${I.handle}?autoplay=true&muted=false`}
                title="MAX on Kick Live Stream"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen={true}
                className="kick-iframe"
              />
            ) : (
              <button
                type="button"
                className="player-cover"
                onClick={() => setPlaying(true)}
                aria-label="Play MAX live stream preview"
              >
                <img
                  src="/img/stream-cover.webp"
                  alt="MAX Kick Stream Preview"
                  loading="lazy"
                />
                <span className="play-ring">{A.play}</span>
                <span className="player-tag">
                  {e.live ? (
                    <>
                      <i className="dot" /> LIVE · {nr(e.live.viewers)} watching
                    </>
                  ) : (
                    "Watch on Kick"
                  )}
                </span>
                {e.live && <span className="player-title">{e.live.title}</span>}
              </button>
            )}
          </div>

          <div className="vods">
            <div className="vods-h">
              <b>Latest streams</b>
              <a href={`${I.kick}/videos`} target="_blank" rel="noreferrer">
                All VODs {A.arrow}
              </a>
            </div>
            <div className="vod-list">
              {e.vods.slice(0, 4).map((l: any) => (
                <a
                  key={l.uuid || l.start}
                  className="vod"
                  href={
                    l.uuid
                      ? `https://kick.com/${I.handle}/videos/${l.uuid}`
                      : I.kick
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="thumb">
                    {l.thumb && <img src={l.thumb} alt="" loading="lazy" />}
                    <em className="tnum">{au(l.duration)}</em>
                  </span>
                  <span className="vod-t">
                    <b>{l.title}</b>
                    <small>
                      {vv(l.start)} · {nr(l.views)} views
                    </small>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {e.clips && e.clips.length > 0 && (
          <div className="clips rv">
            <div className="vods-h">
              <b>Top clips</b>
              <a href={`${I.kick}/clips`} target="_blank" rel="noreferrer">
                All clips {A.arrow}
              </a>
            </div>
            <div className="clip-row">
              {e.clips.map((l: any) => (
                <a
                  key={l.id}
                  className="clip"
                  href={`https://kick.com/${I.handle}/clips/${l.id}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="thumb">
                    <img src={l.thumb} alt="" loading="lazy" />
                    <em className="tnum">{au(l.duration)}</em>
                    <span className="clip-play">{A.play}</span>
                  </span>
                  <b>{l.title}</b>
                  <small>
                    {nr(l.views)} views · by {l.by}
                  </small>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function HomeSocialsSection() {
  const e = [
    { k: "kick", href: I.kick, label: "Kick", sub: `kick.com/${I.handle}`, icon: A.kick },
    { k: "x", href: I.x, label: "X", sub: `${I.xHandle} (${I.followers})`, icon: A.x },
    { k: "discord", href: I.discord, label: "Discord", sub: "Join the Degens", icon: A.discord }
  ];
  return (
    <section className="section">
      <div className="shell">
        <_r kicker="Stay connected" title="Connect with" glow="MAX Degens" center={true} />
        <div className="socials rv">
          {e.map(t => (
            <a
              key={t.k}
              className={"social s-" + t.k}
              href={t.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className="social-i">{t.icon}</span>
              <span>
                <b>{t.label}</b>
                <small>{t.sub}</small>
              </span>
              <span className="social-go">{A.arrow}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePage({
  boards: e,
  kick: t,
  onExpire
}: {
  boards: Record<string, BoardData>;
  kick: any;
  onExpire?: () => void;
}) {
  return (
    <>
      <Tv boards={e} live={!!t.live} onExpire={onExpire} />
      <Mv />
      <Dv boards={e} onExpire={onExpire} />
      <Fv board={e.rbxwin || rbxwinBoard} onExpire={onExpire} />
      <Ov />
      <Iv kick={t} />
      <HomeSocialsSection />
    </>
  );
}

export function Av({
  title: e,
  onClose: t,
  children: n
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    const r = (l: KeyboardEvent) => l.key === "Escape" && t();
    document.addEventListener("keydown", r);
    document.documentElement.classList.add("modal-lock");
    return () => {
      document.removeEventListener("keydown", r);
      document.documentElement.classList.remove("modal-lock");
    };
  }, [t]);

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-label={e}
      onClick={(r: React.MouseEvent) => r.target === r.currentTarget && t()}
    >
      <div className="modal-card">
        <button
          type="button"
          className="modal-x"
          onClick={t}
          aria-label="Close"
        >
          {A.close}
        </button>
        <h3>{e}</h3>
        {n}
      </div>
    </div>
  );
}

export function Uv({ s: e, board }: { s: SiteInfo; board?: BoardData }) {
  const code = board?.streamer?.code || I.code;
  const streamerName = board?.streamer?.name || "Maxs";
  const paidByStreamer = board?.prizesPaidBy === "streamer";

  return (
    <>
      <p className="modal-p">
        Standings mirror the official RbxWin leaderboard at <b>rbxwin.gg/lb/maxs</b> and update every 30 seconds.
      </p>
      <div className="mult">
        {iv.map(t => (
          <div key={t.x} className="mult-row">
            <b>{t.x}</b>
            <span>
              {t.edge} <small>({t.rtp})</small>
              <em>{t.note}</em>
            </span>
          </div>
        ))}
      </div>
      <ul className="rules-list">
        <li>
          Everyone who signed up with or redeemed affiliate code <b>{code}</b> on <b>{e.name}</b> is counted automatically.
        </li>
        <li>
          A settled bet counts what it stakes, win or lose. Pushes and wins or cash-outs under <b>1.25×</b> count nothing.
        </li>
        <li>
          <b>Case Battles</b> always count, win or lose, unless cancelled and refunded. <b>Blackjack</b> counts one-fifth (20%) of its stake.
        </li>
        <li>
          {paidByStreamer ? (
            <>
              Prizes are paid by <b>{streamerName}</b>, not by RbxWin.
            </>
          ) : (
            <>
              Prizes go directly into winners' <b>RbxWin</b> balances automatically shortly after the leaderboard ends.
            </>
          )}
        </li>
        <li>
          Players with a private profile on RbxWin appear as <b>Hidden</b> without an avatar. Banned, staff, and creator accounts are excluded. 18+.
        </li>
      </ul>
    </>
  );
}

export function LeaderboardPage({
  boards: e,
  onExpire
}: {
  boards: Record<string, BoardData>;
  onExpire?: () => void;
}) {
  const n = Be.rbxwin;
  const [showRules, setShowRules] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const board = e.rbxwin || cv.rbxwin || rbxwinBoard;
  const allPlayers = board.players || [];
  const topLeaderWager = allPlayers[0]?.wagered || 1;
  const code = board.streamer?.code || I.code;
  const pageUrl = board.streamer?.page || n.url;
  const streamerName = board.streamer?.name || "Maxs";
  const usdPer1000 = board.usdPer1000Robux || 10;

  const prizeBreakdownText = useMemo(() => {
    const prizes = board.prizes || [];
    if (prizes.length === 0) {
      return `Code ${code} · Live Robux Standings`;
    }
    const labels = ["1st", "2nd", "3rd", "4th"];
    return prizes
      .slice(0, 3)
      .map((robuxAmt, i) => {
        const usdAmt = (robuxAmt / 1000) * usdPer1000;
        return `${labels[i]}: R$${nr(robuxAmt)} (${formatUsd(usdAmt, usdAmt % 1 === 0 ? 0 : 2)})`;
      })
      .join(" · ");
  }, [board.prizes, usdPer1000, code]);

  const filteredPlayers = useMemo(() => {
    if (!searchQuery.trim()) return allPlayers;
    const q = searchQuery.toLowerCase().trim();
    return allPlayers.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        String(p.rank) === q ||
        String(p.wagered).includes(q)
    );
  }, [allPlayers, searchQuery]);

  const totalWagerRobux = useMemo(() => {
    return allPlayers.reduce((sum, p) => sum + (p.wagered || 0), 0);
  }, [allPlayers]);

  const totalWagerUsd = useMemo(() => {
    return allPlayers.reduce((sum, p) => sum + (p.wageredUsd || 0), 0);
  }, [allPlayers]);

  return (
    <div
      className="page lb"
      style={{ "--ac": n.accent, "--ac-ink": n.accentInk } as React.CSSProperties}
    >
      <section className="lb-head">
        <div className="shell">
          <div className="lb-title rv">
            <span className="kicker">
              <i className={board.status === "live" ? "dot live" : "dot"} />{" "}
              <RbxWinBadge size="sm" /> · {board.title || "MAXS Official Leaderboard"}
            </span>
            <h1>
              <span className="lb-pool">
                {board.pool > 0 ? (
                  <Ge v={board.pool} unit="robux" count={false} />
                ) : (
                  "R$ —"
                )}
              </span>
              <span className="lb-sub">
                {board.poolUsd && board.poolUsd > 0 ? (
                  <>
                    <em>{formatUsd(board.poolUsd, 2)} USD</em> · {prizeBreakdownText}
                  </>
                ) : (
                  prizeBreakdownText
                )}
              </span>
            </h1>
            <p>
              Official <b>rbxwin.gg</b> leaderboard for code <b>{code}</b>! Settled wagers on Cases, Case Battles, and RbxWin Originals are tracked automatically in Robux (with USD equivalents) and refreshed every 30 seconds.
            </p>
            {board.prizesPaidBy === "streamer" && (
              <p style={{ marginTop: "10px", color: "#f7c948", fontWeight: 700 }}>
                Prizes are paid by {streamerName}, not by RbxWin.
              </p>
            )}

            <div className="lb-row">
              <Countdown board={board} onExpire={onExpire} />
              <div className="lb-btns">
                <Ao big={false} code={code} />
                <a
                  className="btn primary"
                  href={pageUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Play on {n.name} {A.arrow}
                </a>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => setShowRules(true)}
                >
                  {A.info} Rules
                </button>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                gap: "14px",
                marginTop: "28px"
              }}
            >
              <div
                style={{
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "14px",
                  padding: "16px 20px"
                }}
              >
                <span style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase", color: "var(--mute)", letterSpacing: "0.06em" }}>
                  Prize Pool
                </span>
                <div style={{ fontSize: "22px", fontWeight: 900, color: "#fff", marginTop: "4px" }}>
                  {board.pool > 0 ? `R$${nr(board.pool)}` : "Syncing..."}
                </div>
                <span style={{ fontSize: "11.5px", color: "#38bdf8" }}>
                  {board.poolUsd && board.poolUsd > 0
                    ? `${formatUsd(board.poolUsd, 2)} USD (${(board.prizes || []).length} paid places)`
                    : "Official RbxWin Pool"}
                </span>
              </div>

              <div
                style={{
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "14px",
                  padding: "16px 20px"
                }}
              >
                <span style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase", color: "var(--mute)", letterSpacing: "0.06em" }}>
                  Top 50 Wagered
                </span>
                <div style={{ fontSize: "22px", fontWeight: 900, color: "#fff", marginTop: "4px" }}>
                  R${nr(totalWagerRobux)}
                </div>
                <span style={{ fontSize: "11.5px", color: "#38bdf8" }}>
                  {formatUsd(totalWagerUsd, 2)} USD across {allPlayers.length} contenders
                </span>
              </div>

              <div
                style={{
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "14px",
                  padding: "16px 20px"
                }}
              >
                <span style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase", color: "var(--mute)", letterSpacing: "0.06em" }}>
                  Payout Method
                </span>
                <div style={{ fontSize: "22px", fontWeight: 900, color: "#fff", marginTop: "4px" }}>
                  {board.prizesPaidBy === "streamer" ? `By ${streamerName}` : "Auto RbxWin"}
                </div>
                <span style={{ fontSize: "11.5px", color: "#38bdf8" }}>
                  {board.prizesPaidBy === "streamer"
                    ? "Paid directly by streamer"
                    : "Credited to RbxWin balance"}
                </span>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "16px",
                background: "rgba(10, 22, 40, 0.75)",
                border: "1px solid rgba(0, 132, 255, 0.25)",
                borderRadius: "18px",
                padding: "20px",
                marginTop: "20px",
                textAlign: "left"
              }}
            >
              {[
                {
                  img: "/img/sr-1.webp",
                  name: "Cases & Case Battles",
                  tag: "100% Stake Weight (1.0×)",
                  note: "Case Battles always count unless cancelled"
                },
                {
                  img: "/img/sr-2.webp",
                  name: "RbxWin Originals",
                  tag: "Upgrader · Mines · Chicken · Keno",
                  note: "Settled bets count at ≥ 1.25× multiplier"
                },
                {
                  img: "/img/sr-3.webp",
                  name: "Blackjack & Table",
                  tag: "20% Stake Weight (0.2×)",
                  note: "Blackjack counts one-fifth of settled stake"
                }
              ].map((p, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "10px 14px",
                    background: "rgba(255, 255, 255, 0.03)",
                    borderRadius: "12px",
                    border: "1px solid rgba(255, 255, 255, 0.06)"
                  }}
                >
                  <img
                    src={p.img}
                    alt={p.name}
                    style={{
                      width: "48px",
                      height: "64px",
                      objectFit: "cover",
                      borderRadius: "8px",
                      filter: "drop-shadow(0 6px 14px rgba(0,132,255,0.4))"
                    }}
                  />
                  <div>
                    <b style={{ color: "#fff", fontSize: "14px", display: "block" }}>{p.name}</b>
                    <span style={{ fontSize: "12px", color: "#38bdf8", fontWeight: 700 }}>{p.tag}</span>
                    <small style={{ fontSize: "11px", color: "var(--mute)", display: "block" }}>{p.note}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="shell">
          <Kd board={board} s={n} />

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "14px",
              marginTop: "28px",
              marginBottom: "16px",
              padding: "16px 20px",
              background: "rgba(10, 17, 24, 0.6)",
              border: "1px solid var(--line)",
              borderRadius: "16px"
            }}
          >
            <div style={{ position: "relative", flex: "1", minWidth: "240px", maxWidth: "420px" }}>
              <input
                type="text"
                placeholder="Search RbxWin username or rank..."
                value={searchQuery}
                onChange={ev => setSearchQuery(ev.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 38px 10px 14px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "10px",
                  color: "#fff",
                  fontSize: "13.5px",
                  outline: "none"
                }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    color: "var(--mute)",
                    fontSize: "14px",
                    cursor: "pointer"
                  }}
                >
                  ✕
                </button>
              )}
            </div>

            <div style={{ fontSize: "13px", color: "var(--mute)" }}>
              Showing <b style={{ color: "#fff" }}>{filteredPlayers.length}</b> of {allPlayers.length} contenders
            </div>
          </div>

          <div className="table rv">
            <div className="tr th">
              <span>Place</span>
              <span>Player</span>
              <span className="r">Wagered (Robux / USD)</span>
              <span className="r">Prize</span>
            </div>

            {filteredPlayers.length > 0 ? (
              filteredPlayers.map(c => {
                const isWinner = (c.prize || 0) > 0;
                const barRatio =
                  topLeaderWager > 0 ? Math.min(1, (c.wagered || 0) / topLeaderWager) : 0;

                return (
                  <div
                    key={c.rank}
                    className="tr"
                    style={{ background: isWinner ? "rgba(0, 132, 255, 0.04)" : "transparent" }}
                  >
                    <span className="rk tnum" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      {c.rank === 1 ? (
                        <span style={{ background: "linear-gradient(135deg, #ffd700, #b8860b)", color: "#000", fontWeight: 900, fontSize: "11px", padding: "2px 8px", borderRadius: "6px" }}>
                          #1
                        </span>
                      ) : c.rank === 2 ? (
                        <span style={{ background: "linear-gradient(135deg, #e0e0e0, #9e9e9e)", color: "#000", fontWeight: 900, fontSize: "11px", padding: "2px 8px", borderRadius: "6px" }}>
                          #2
                        </span>
                      ) : c.rank === 3 ? (
                        <span style={{ background: "linear-gradient(135deg, #cd7f32, #8b4513)", color: "#fff", fontWeight: 900, fontSize: "11px", padding: "2px 8px", borderRadius: "6px" }}>
                          #3
                        </span>
                      ) : (
                        <span style={{ color: "var(--mute)" }}>#{c.rank}</span>
                      )}
                    </span>

                    <span className="pl">
                      <Qd p={c} size={32} />
                      <b
                        title={c.name}
                        style={{
                          fontSize: "14px",
                          color: c.hidden ? "var(--mute)" : "#fff",
                          fontStyle: c.hidden ? "italic" : "normal"
                        }}
                      >
                        {c.name}
                      </b>
                    </span>

                    <span className="r wg">
                      <span>
                        <Ge v={c.wagered} unit="robux" dec={0} usd={c.wageredUsd} usdDec={2} />
                      </span>
                      <i
                        className="bar"
                        style={{ "--w": barRatio } as React.CSSProperties}
                        aria-hidden="true"
                      />
                    </span>

                    <span className={"r pz" + (isWinner ? "" : " none")}>
                      {isWinner ? (
                        <span
                          style={{
                            display: "inline-flex",
                            flexDirection: "column",
                            alignItems: "flex-end",
                            color: "#38bdf8",
                            fontWeight: 800,
                            background: "rgba(56, 189, 248, 0.12)",
                            padding: "4px 10px",
                            borderRadius: "8px",
                            fontSize: "13px",
                            lineHeight: 1.25
                          }}
                        >
                          <Ge v={c.prize} unit="robux" dec={0} />
                          {c.prizeUsd !== undefined && (
                            <small style={{ fontSize: "10.5px", color: "var(--mute)", fontWeight: 600 }}>
                              {formatUsd(c.prizeUsd, 2)}
                            </small>
                          )}
                        </span>
                      ) : (
                        <span style={{ color: "var(--mute)" }}>—</span>
                      )}
                    </span>
                  </div>
                );
              })
            ) : (
              <div style={{ padding: "40px 20px", textAlign: "center", color: "var(--mute)" }}>
                {searchQuery ? (
                  <>
                    No players found matching "<b>{searchQuery}</b>"
                  </>
                ) : board.loading ? (
                  <>Loading live standings from RbxWin...</>
                ) : (
                  <>No bets recorded yet in this round. Standings update every minute!</>
                )}
              </div>
            )}
          </div>

          <p className="fine rv">
            Private profiles appear as "Hidden". Standings sync directly from{" "}
            <a href={pageUrl} target="_blank" rel="noreferrer" style={{ color: "#38bdf8", textDecoration: "underline" }}>
              rbxwin.gg/lb/maxs
            </a>{" "}
            for code <b>{code}</b> (1 Robux = ${(usdPer1000 / 1000).toFixed(3)} USD · {formatUsd(usdPer1000, 2)} per 1,000 R$).
            {board.prizesPaidBy === "streamer"
              ? ` Prizes are paid by ${streamerName}, not by RbxWin.`
              : " Prizes are credited automatically to winners' RbxWin balances after the leaderboard ends."}
          </p>
        </div>
      </section>

      {showRules && (
        <Av title={`${n.name} leaderboard rules`} onClose={() => setShowRules(false)}>
          <Uv s={n} board={board} />
        </Av>
      )}
    </div>
  );
}

export function Yd({ id: e }: { id: string }) {
  if (e === "rbx-lb") {
    return (
      <div className="art art-wager" aria-hidden="true">
        {[0.35, 0.55, 0.75, 1].map((t, n) => (
          <i key={n} style={{ "--h": t, "--i": n } as React.CSSProperties} />
        ))}
      </div>
    );
  }
  if (e === "rbx-cases") {
    return (
      <div className="art art-buy" aria-hidden="true" style={{ background: "linear-gradient(135deg, rgba(18,170,255,0.2), rgba(229,254,0,0.15))", borderColor: "#12AAFF" }}>
        <span className="gift">🎁</span>
        <span className="spark s1" style={{ color: "#E5FE00" }}>✦</span>
        <span className="spark s2" style={{ color: "#12AAFF" }}>✦</span>
        <span className="spark s3" style={{ color: "#E5FE00" }}>✦</span>
      </div>
    );
  }
  if (e === "rbx-originals") {
    return (
      <div className="art art-match" aria-hidden="true" style={{ borderColor: "#0084FF" }}>
        <b style={{ color: "#38bdf8" }}>1.25×</b>
        <span>ORIGINALS</span>
      </div>
    );
  }
  if (e === "rbx-payouts") {
    return (
      <div className="art art-signup" aria-hidden="true" style={{ background: "linear-gradient(135deg, rgba(56,189,248,0.18), rgba(139,61,255,0.18))" }}>
        <span className="tag-card">
          <small>ROBUX POOL</small>
          <b style={{ color: "#fbbf24" }}>AUTO PAY</b>
        </span>
      </div>
    );
  }
  if (e === "rbx-daily") {
    return (
      <div className="art art-loss" aria-hidden="true">
        <span className="coin c1">R$</span>
        <span className="coin c2">$</span>
        <span className="coin c3">MAX</span>
      </div>
    );
  }
  return (
    <div className="art art-buy" aria-hidden="true">
      <span className="gift">🎰</span>
      <span className="spark s1">✦</span>
      <span className="spark s2">✦</span>
      <span className="spark s3">✦</span>
    </div>
  );
}

export function Bv({ b: e, i: t }: { b: any; i: number }) {
  const n = Io(7);
  return (
    <article
      className={"bonus rv b-" + e.id}
      style={{ "--d": `${t * 70}ms` } as React.CSSProperties}
      ref={n}
    >
      <Yd id={e.id} />
      <div className="bonus-copy">
        <span className="bonus-tag">{e.tag}</span>
        <h3>{e.title}</h3>
        <p className="bonus-line">{e.line}</p>
        <p>{e.body}</p>
      </div>
    </article>
  );
}

export function RewardsPage({ boards }: { boards?: Record<string, BoardData> }) {
  const e = Be.rbxwin;
  const board = boards?.rbxwin || rbxwinBoard;
  const code = board.streamer?.code || I.code;
  const pageUrl = board.streamer?.page || I.rbxwin;
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div
      className="page bn"
      style={{ "--ac": e.accent, "--ac-ink": e.accentInk } as React.CSSProperties}
    >
      <section className="bn-hero">
        <img
          className="side-planet l"
          src="/img/planet-left.webp"
          alt=""
          aria-hidden="true"
        />
        <img
          className="side-planet r"
          src="/img/planet-right.webp"
          alt=""
          aria-hidden="true"
        />
        <div className="shell bn-hero-in">
          <div className="bn-call">
            <span className="ring-wave w1" />
            <span className="ring-wave w2" />
            <span className="ring-wave w3" />
            <CrownFigure className="call-cat big" eager={true} />
            <span className="phone big">{A.phone}</span>
          </div>
          <div className="bn-copy">
            <span className="kicker" style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "rgba(0,132,255,0.12)", border: "1px solid rgba(0,132,255,0.3)", padding: "6px 16px", borderRadius: "20px" }}>
              <RbxWinBadge size="sm" />
              <span style={{ color: "#38bdf8", fontWeight: 700 }}>Code {code}</span>
            </span>
            <h1>
              VIP <span className="glow-t">REWARDS & VAULT</span>
            </h1>
            <p className="bn-loss" style={{ maxWidth: "680px", margin: "12px auto 20px" }}>
              Compete in the <b>Live RbxWin Robux Leaderboard, Case Battles & Community Drops</b> on rbxwin.gg with code <b>{code}</b>!
            </p>
            <div className="hero-cta" style={{ justifyContent: "center", flexWrap: "wrap", gap: "12px" }}>
              <Ao big={true} code={code} />
              <a
                className="btn primary"
                href={pageUrl}
                target="_blank"
                rel="noreferrer"
                style={{ background: "linear-gradient(135deg, #0084FF, #38BDF8)", color: "#fff", fontWeight: 800, padding: "12px 24px" }}
              >
                Play on rbxwin.gg {A.arrow}
              </a>
              <Link className="btn ghost" to="/leaderboard" style={{ borderRadius: "12px", padding: "12px 24px" }}>
                Live Leaderboard
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="shell">
          <div style={{ maxWidth: "760px", margin: "0 auto 36px" }}>
            <div
              style={{
                background: "linear-gradient(180deg, rgba(0, 132, 255, 0.08) 0%, rgba(10, 22, 40, 0.85) 100%)",
                border: "1px solid rgba(0, 132, 255, 0.4)",
                borderRadius: "20px",
                padding: "28px",
                boxShadow: "0 12px 36px rgba(0,0,0,0.4)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between"
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px", flexWrap: "wrap", gap: "10px" }}>
                  <RbxWinBadge size="md" />
                  <span style={{ background: "rgba(56,189,248,0.15)", border: "1px solid #38bdf8", color: "#38bdf8", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: 800 }}>
                    CODE: {code}
                  </span>
                </div>
                <h3 style={{ fontSize: "22px", fontWeight: 900, color: "#fff", marginBottom: "8px" }}>
                  {board.title || "Official MAXS Robux Leaderboard"} & Rewards Hub
                </h3>
                <p style={{ color: "var(--mute)", fontSize: "14.5px", lineHeight: 1.6, marginBottom: "20px" }}>
                  Play under code <b style={{ color: "#38bdf8" }}>{code}</b> on <b>rbxwin.gg</b> across Roblox Cases, live Case Battles, Upgrader, Mines, Chicken, Slide, Keno, Limbo, Coinflip, and Blackjack to climb the live Robux leaderboard!
                </p>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "10px", marginBottom: "24px" }}>
                  <div style={{ background: "rgba(0,0,0,0.25)", padding: "10px 14px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <div style={{ fontSize: "11px", color: "var(--mute)", textTransform: "uppercase" }}>Race Prize Pool</div>
                    <div style={{ fontSize: "16px", fontWeight: 800, color: "#38bdf8" }}>
                      {board.pool > 0 ? `R$${nr(board.pool)} (${formatUsd(board.poolUsd, 0)})` : "Live Robux Pool"}
                    </div>
                  </div>
                  <div style={{ background: "rgba(0,0,0,0.25)", padding: "10px 14px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <div style={{ fontSize: "11px", color: "var(--mute)", textTransform: "uppercase" }}>Cases & Battles</div>
                    <div style={{ fontSize: "16px", fontWeight: 800, color: "#E5FE00" }}>1.0× Weight</div>
                  </div>
                  <div style={{ background: "rgba(0,0,0,0.25)", padding: "10px 14px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <div style={{ fontSize: "11px", color: "var(--mute)", textTransform: "uppercase" }}>Standings Sync</div>
                    <div style={{ fontSize: "15px", fontWeight: 800, color: "#fff" }}>Every 30 Secs</div>
                  </div>
                  <div style={{ background: "rgba(0,0,0,0.25)", padding: "10px 14px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <div style={{ fontSize: "11px", color: "var(--mute)", textTransform: "uppercase" }}>Affiliate Code</div>
                    <div style={{ fontSize: "16px", fontWeight: 800, color: "#38bdf8" }}>{code}</div>
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                <a
                  className="btn solid"
                  href={pageUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ background: "linear-gradient(135deg, #0084FF, #38BDF8)", color: "#fff", fontWeight: 800, textAlign: "center", justifyContent: "center", flex: "1 1 220px", padding: "14px" }}
                >
                  Play on rbxwin.gg {A.arrow}
                </a>
                <Link
                  className="btn line"
                  to="/leaderboard"
                  style={{ textAlign: "center", justifyContent: "center", flex: "1 1 220px", padding: "14px" }}
                >
                  View Live Leaderboard {A.arrow}
                </Link>
              </div>
            </div>
          </div>

          <div className="bonus-grid">
            {av.map((r, l) => (
              <Bv key={r.id} b={r} i={l} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <_r
            kicker="HOW TO COMPETE"
            title="THREE SIMPLE STEPS TO"
            glow="START"
            center={true}
          />
          <ol className="steps rv">
            <li>
              <span className="st-n">01</span>
              <b>Redeem Code {code}</b>
              <p>
                Sign up on rbxwin.gg or enter affiliate code <b style={{ color: "#38bdf8" }}>{code}</b> so every eligible wager is linked to our leaderboard.
              </p>
              <a href={pageUrl} target="_blank" rel="noreferrer">
                rbxwin.gg/lb/maxs {A.arrow}
              </a>
            </li>
            <li>
              <span className="st-n">02</span>
              <b>Play Cases & Originals</b>
              <p>
                Open Roblox Cases, battle other players live, or play RbxWin Originals—standings update automatically every 30 seconds!
              </p>
              <Link to="/leaderboard">See Live Standings {A.arrow}</Link>
            </li>
            <li>
              <span className="st-n">03</span>
              <b>Collect Robux Prizes</b>
              <p>
                Finish in the paid places to receive your Robux share, and join our Discord for community events and stream drops!
              </p>
              <a href={I.discord} target="_blank" rel="noreferrer">
                Join Discord {A.arrow}
              </a>
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <_r kicker="FREQUENTLY ASKED" title="RBXWIN & LEADERBOARD" glow="FAQ" center={true} />
          <div style={{ maxWidth: "800px", margin: "32px auto 0", display: "grid", gap: "14px" }}>
            {maxFaq.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  style={{
                    background: "var(--panel)",
                    border: "1px solid var(--line)",
                    borderRadius: "14px",
                    overflow: "hidden",
                    transition: "border-color .2s"
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "20px 24px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "var(--ink)",
                      background: "none",
                      border: "none",
                      cursor: "pointer"
                    }}
                  >
                    <span>{faq.q}</span>
                    <span style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform .25s", color: "var(--v)" }}>
                      ▼
                    </span>
                  </button>
                  {isOpen && (
                    <p style={{ padding: "0 24px 20px", color: "var(--mute)", lineHeight: 1.6, margin: 0, fontSize: "14.5px" }}>
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export function Intro({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);

  const finish = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(() => {
      onDone();
    }, 650);
  };

  useEffect(() => {
    document.documentElement.classList.add("intro-lock");
    const timer = setTimeout(() => {
      finish();
    }, 3800);
    return () => {
      clearTimeout(timer);
      document.documentElement.classList.remove("intro-lock");
    };
  }, []);

  const rays = Array.from({ length: 32 });

  return (
    <div className={"intro" + (leaving ? " out" : "")}>
      <div className="warp" aria-hidden="true">
        {rays.map((_, i) => (
          <i
            key={i}
            style={
              {
                "--a": `${i * (360 / 32)}deg`,
                "--d": `${((i % 7) * 0.12).toFixed(2)}s`
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="intro-word" aria-label="MAX DEGENS">
        {"MAX DEGENS".split("").map((c, i) => (
          <span key={i} style={{ "--i": i } as React.CSSProperties}>
            {c === " " ? "\u00A0" : c}
          </span>
        ))}
      </div>

      <div className="intro-stage">
        <PlanetSphere className="intro-planet" />
        <div className="intro-max-emblem">
          <img
            src="/img/max-wordmark-tight.png"
            alt="MAX"
            width="781"
            height="512"
            style={{
              width: "100%",
              height: "auto",
              aspectRatio: "781 / 512",
              filter:
                "drop-shadow(0 16px 32px rgba(0,0,0,.85)) drop-shadow(0 0 45px rgba(139,61,255,.7)) drop-shadow(0 0 20px rgba(34,227,154,.4))"
            }}
          />
        </div>
      </div>

      <div className="intro-sub">OFFICIAL MAX DEGENS COMMUNITY • REWARDS HUB</div>

      <button
        type="button"
        className="intro-skip"
        onClick={finish}
        aria-label="Skip intro animation"
      >
        Skip ↗
      </button>
    </div>
  );
}

export function Wv() {
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === "undefined") return false;
    return !sessionStorage.getItem("max_intro_seen");
  });

  const handleIntroDone = () => {
    sessionStorage.setItem("max_intro_seen", "1");
    setShowIntro(false);
  };

  const e = useLocation();
  const t = kv();
  const { boards: n, refresh } = Sv();
  const activeCode = n.rbxwin?.streamer?.code || I.code;

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as any });
  }, [e.key]);

  jv(
    e.pathname +
      JSON.stringify(
        Object.values(n).map(l => `${l.status}-${l.players?.length || 0}-${l.loading}`)
      )
  );

  const r = useMemo(() => e.pathname.split("/")[1] || "home", [e.pathname]);

  useEffect(() => {
    document.documentElement.dataset.page = r;
  }, [r]);

  return (
    <>
      {showIntro && <Intro onDone={handleIntroDone} />}
      <Nv />
      <Pv />
      <Rv live={!!t.live} code={activeCode} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage boards={n} kick={t} onExpire={refresh} />} />
          <Route path="/leaderboard" element={<LeaderboardPage boards={n} onExpire={refresh} />} />
          <Route path="/leaderboards" element={<LeaderboardPage boards={n} onExpire={refresh} />} />
          <Route path="/leaderboards/:site" element={<LeaderboardPage boards={n} onExpire={refresh} />} />
          <Route path="/leaderboard/:site" element={<LeaderboardPage boards={n} onExpire={refresh} />} />
          <Route path="/rewards" element={<RewardsPage boards={n} />} />
          <Route path="/bonuses" element={<Navigate to="/rewards" replace={true} />} />
          <Route path="*" element={<HomePage boards={n} kick={t} onExpire={refresh} />} />
        </Routes>
      </main>
      <_v />
      <div id="toast" role="status" aria-live="polite" />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Wv />
    </BrowserRouter>
  );
}

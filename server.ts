import express, { Request, Response } from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

const RBXWIN_API_URL = (
  process.env.RBXWIN_API_URL || "https://rbxwin.gg/api/v1/leaderboard"
).trim();

function getApiKey(): string {
  return (process.env.RBXWIN_API_KEY || "").trim();
}

function resolveRbxwinUrl(url: unknown): string | null {
  if (typeof url !== "string" || !url.trim()) return null;
  const trimmed = url.trim();
  if (trimmed.startsWith("/")) {
    return `https://rbxwin.gg${trimmed}`;
  }
  return trimmed;
}

const defaultStreamer = {
  name: "Maxs",
  avatar: null as string | null,
  kick: "MAXdegens",
  code: "MAXS",
  page: "https://rbxwin.gg/lb/maxs"
};

function createEmptyBoard(overrides: Record<string, any> = {}) {
  const now = Date.now();
  return {
    site: "rbxwin",
    name: "rbxwin.gg",
    title: "Maxs's Leaderboard",
    status: "ended",
    live: false,
    paid: false,
    prizesPaidBy: "rbxwin",
    repeats: false,
    startsAt: 0,
    endsAt: 0,
    secondsLeft: 0,
    fetchedAt: now,
    pool: 0,
    poolUsd: 0,
    prizes: [] as number[],
    currency: "Robux",
    usdPer1000Robux: 10,
    updatedAt: new Date(now).toISOString(),
    refreshSeconds: 30,
    leaderboardId: null as string | null,
    streamer: { ...defaultStreamer },
    players: [] as any[],
    source: "rbxwin-empty",
    lastUpdated: now,
    ...overrides
  };
}

let cachedBoard: any = null;
let lastFetchTime = 0;
let cacheTtlMs = 30 * 1000;

function withAdjustedCountdown(board: any, now: number) {
  const elapsedSec = Math.max(0, Math.floor((now - (board.fetchedAt || now)) / 1000));
  const shouldTick = board.status === "live" || board.status === "upcoming";
  const adjustedSecondsLeft = shouldTick
    ? Math.max(0, (Number(board.secondsLeft) || 0) - elapsedSec)
    : Number(board.secondsLeft) || 0;

  return {
    ...board,
    secondsLeft: adjustedSecondsLeft,
    fetchedAt: now
  };
}

async function fetchRbxwinLeaderboard() {
  const now = Date.now();
  const apiKey = getApiKey();

  if (!apiKey) {
    return createEmptyBoard({
      status: "unconfigured",
      source: "unconfigured",
      apiError: "RBXWIN_API_KEY is not set in environment variables."
    });
  }

  // Check if cached data is still fresh AND hasn't crossed a countdown 0 boundary
  if (cachedBoard && now - lastFetchTime < cacheTtlMs) {
    const crossedZero =
      (cachedBoard.status === "live" || cachedBoard.status === "upcoming") &&
      cachedBoard.secondsLeft > 0 &&
      now - cachedBoard.fetchedAt >= cachedBoard.secondsLeft * 1000;

    if (!crossedZero) {
      return withAdjustedCountdown(cachedBoard, now);
    }
  }

  try {
    const response = await fetch(RBXWIN_API_URL, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "X-API-Key": apiKey
      },
      signal: AbortSignal.timeout(8000)
    });

    const text = await response.text();
    let data: any = null;
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }

    if (!response.ok || !data || data.error) {
      const errMsg =
        data?.error || `RbxWin API responded with HTTP ${response.status}`;

      // For transient 5xx errors, serve stale good cache if available
      if (response.status >= 500 && cachedBoard) {
        return {
          ...withAdjustedCountdown(cachedBoard, now),
          stale: true,
          apiError: errMsg
        };
      }

      const emptyStatus =
        response.status === 404
          ? "no_active_leaderboard"
          : response.status === 401 || response.status === 403
          ? "auth_error"
          : "error";

      return createEmptyBoard({
        status: emptyStatus,
        source: "rbxwin-error",
        apiError: errMsg
      });
    }

    const lb = data.leaderboard || {};
    const streamer = data.streamer || {};
    const rawEntries = Array.isArray(data.entries) ? data.entries : [];
    const usdPer1000 = Number(data.usdPer1000Robux) || 10;

    const prizes: number[] = Array.isArray(lb.prizes)
      ? lb.prizes.map((p: any) => Number(p) || 0)
      : [];

    const players = rawEntries.map((entry: any, idx: number) => {
      const rank = Number(entry.place ?? idx + 1);
      const hidden = Boolean(entry.hidden);
      const wagered = Number(entry.wagered) || 0;
      const wageredUsd =
        entry.wageredUsd !== undefined
          ? Number(entry.wageredUsd) || 0
          : Number(((wagered / 1000) * usdPer1000).toFixed(2));
      const prize =
        entry.prize !== undefined
          ? Number(entry.prize) || 0
          : prizes[rank - 1] || 0;
      const prizeUsd =
        entry.prizeUsd !== undefined
          ? Number(entry.prizeUsd) || 0
          : Number(((prize / 1000) * usdPer1000).toFixed(2));

      return {
        rank,
        name: hidden ? "Hidden" : String(entry.name || `Player #${rank}`),
        hidden,
        avatar: hidden ? null : resolveRbxwinUrl(entry.avatar),
        wagered,
        wageredUsd,
        prize,
        prizeUsd
      };
    });

    const pool = Number(lb.prizePool) || prizes.reduce((a, b) => a + b, 0);
    const poolUsd =
      lb.prizePoolUsd !== undefined
        ? Number(lb.prizePoolUsd) || 0
        : Number(((pool / 1000) * usdPer1000).toFixed(2));

    const startsAt = lb.startsAt ? Date.parse(String(lb.startsAt)) || 0 : 0;
    const endsAt = lb.endsAt ? Date.parse(String(lb.endsAt)) || 0 : 0;
    const status = String(lb.status || "live").toLowerCase();
    const secondsLeft = Math.max(0, Number(lb.secondsLeft) || 0);
    const refreshSeconds = Math.max(30, Number(data.refreshSeconds) || 30);

    cacheTtlMs = Math.min(refreshSeconds * 1000, 5 * 60 * 1000);

    const normalized = {
      site: "rbxwin",
      name: "rbxwin.gg",
      title: String(lb.title || "Maxs's Leaderboard"),
      status,
      live: status === "live",
      paid: Boolean(lb.paid),
      prizesPaidBy: lb.prizesPaidBy === "streamer" ? "streamer" : "rbxwin",
      repeats: Boolean(lb.repeats),
      startsAt,
      endsAt,
      secondsLeft,
      fetchedAt: now,
      pool,
      poolUsd,
      prizes,
      currency: String(data.currency || "Robux"),
      usdPer1000Robux: usdPer1000,
      updatedAt: data.updatedAt || new Date(now).toISOString(),
      refreshSeconds,
      leaderboardId: lb.id || null,
      streamer: {
        name: String(streamer.name || defaultStreamer.name),
        avatar: resolveRbxwinUrl(streamer.avatar),
        kick: String(streamer.kick || defaultStreamer.kick),
        code: String(streamer.code || defaultStreamer.code),
        page: String(streamer.page || defaultStreamer.page)
      },
      players,
      source: "live-rbxwin",
      lastUpdated: now
    };

    cachedBoard = normalized;
    lastFetchTime = now;
    return normalized;
  } catch (err: any) {
    const errMsg = err?.message || "Unable to reach RbxWin Leaderboard API";
    if (cachedBoard) {
      return {
        ...withAdjustedCountdown(cachedBoard, now),
        stale: true,
        apiError: errMsg
      };
    }
    return createEmptyBoard({
      status: "error",
      source: "network-error",
      apiError: errMsg
    });
  }
}

async function handleLeaderboardRequest(_req: Request, res: Response) {
  const board = await fetchRbxwinLeaderboard();
  res.setHeader("Cache-Control", "public, max-age=15");
  return res.json(board);
}

app.get("/api/leaderboard", handleLeaderboardRequest);
app.get("/api/rbxwin/leaderboard", handleLeaderboardRequest);
app.get("/api/board", handleLeaderboardRequest);

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({
    status: "ok",
    configured: Boolean(getApiKey()),
    time: new Date().toISOString()
  });
});

async function startServer() {
  const isProduction = process.env.NODE_ENV === "production";

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true, port: PORT, host: "0.0.0.0" },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();

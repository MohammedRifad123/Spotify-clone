// Simple lyrics API client using LRCLIB with a graceful fallback.

export type SyncedLine = {
  timeMs: number;
  text: string;
};

export type LyricsData = {
  // Unsynced text split into lines
  lines: string[];
  // Optional time-synced lines
  syncedLines?: SyncedLine[];
};

type LrcLibResponse = {
  plainLyrics?: string | null;
  syncedLyrics?: string | null;
};

function parseLrcToSyncedLines(lrc: string): SyncedLine[] {
  const lines = lrc.split(/\r?\n/);
  const result: SyncedLine[] = [];

  for (const raw of lines) {
    const match = raw.match(/\[(\d+):(\d+(?:\.\d+)?)\](.*)/);
    if (!match) continue;
    const [, minStr, secStr, text] = match;
    const minutes = parseInt(minStr, 10) || 0;
    const seconds = parseFloat(secStr) || 0;
    const timeMs = (minutes * 60 + seconds) * 1000;
    const trimmed = text.trim();
    if (!trimmed) continue;
    result.push({ timeMs, text: trimmed });
  }

  return result.sort((a, b) => a.timeMs - b.timeMs);
}

async function fetchFromLrcLib(artist: string, title: string): Promise<LrcLibResponse | null> {
  const params = new URLSearchParams({
    track_name: title,
    artist_name: artist,
  });

  try {
    const res = await fetch(`https://lrclib.net/api/get?${params.toString()}`);
    if (!res.ok) return null;
    const json = (await res.json()) as {
      plainLyrics?: string;
      syncedLyrics?: string;
    };
    return {
      plainLyrics: json.plainLyrics ?? null,
      syncedLyrics: json.syncedLyrics ?? null,
    };
  } catch {
    return null;
  }
}

async function fetchFromLyricsOvh(artist: string, title: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.lyrics.ovh/v1/${encodeURIComponent(artist)}/${encodeURIComponent(title)}`,
    );
    if (!res.ok) return null;
    const json = (await res.json()) as { lyrics?: string };
    return json.lyrics ?? null;
  } catch {
    return null;
  }
}

export async function fetchLyrics(artist: string, title: string): Promise<LyricsData | null> {
  // Try LRCLIB first for potential synced lyrics
  const lrclib = await fetchFromLrcLib(artist, title);

  if (lrclib && (lrclib.plainLyrics || lrclib.syncedLyrics)) {
    const plain = lrclib.plainLyrics ?? lrclib.syncedLyrics ?? '';
    const baseLines = plain
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    const data: LyricsData = { lines: baseLines };

    if (lrclib.syncedLyrics) {
      const syncedLines = parseLrcToSyncedLines(lrclib.syncedLyrics);
      if (syncedLines.length) {
        data.syncedLines = syncedLines;
      }
    }
    return data;
  }

  // Fallback: lyrics.ovh for plain text
  const fallback = await fetchFromLyricsOvh(artist, title);
  if (!fallback) return null;

  return {
    lines: fallback
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean),
  };
}


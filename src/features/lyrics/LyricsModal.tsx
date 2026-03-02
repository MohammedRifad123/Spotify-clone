import React, { useEffect, useMemo, useRef, useState } from 'react';
import { fetchLyrics, type LyricsData, type SyncedLine } from '../../services/lyricsApi';
import { usePlayerStore } from '../../store/usePlayerStore';
import { useTheme } from '../../theme/ThemeContext';

type LyricsModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

type DisplayLine = {
  index: number;
  text: string;
  timeMs: number;
};

export const LyricsModal: React.FC<LyricsModalProps> = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  const { currentTrack, progress } = usePlayerStore((state) => ({
    currentTrack: state.currentTrack,
    progress: state.progress,
  }));

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lyrics, setLyrics] = useState<LyricsData | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Fetch lyrics whenever modal opens for a track
  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      if (!isOpen || !currentTrack) return;
      setLoading(true);
      setError(null);
      setLyrics(null);

      const artist = currentTrack.artist;
      const title = currentTrack.title;

      try {
        const data = await fetchLyrics(artist, title);
        if (cancelled) return;
        if (!data || !data.lines.length) {
          setError('Lyrics not available for this track.');
          return;
        }
        setLyrics(data);
      } catch (e) {
        if (!cancelled) {
          setError('Failed to load lyrics.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [isOpen, currentTrack?.id]);

  const displayLines: DisplayLine[] = useMemo(() => {
    if (!lyrics) return [];
    const { lines, syncedLines } = lyrics;

    if (syncedLines && syncedLines.length) {
      return syncedLines.map((line, index) => ({
        index,
        text: line.text,
        timeMs: line.timeMs,
      }));
    }

    // Mock timing when only plain lyrics are available
    const totalMs =
      (currentTrack?.durationSeconds ?? lines.length * 2.5) * 1000; // fallback ~2.5s per line
    const perLine = lines.length ? totalMs / lines.length : 0;

    return lines.map((text, index) => ({
      index,
      text,
      timeMs: perLine * index,
    }));
  }, [lyrics, currentTrack?.durationSeconds]);

  const activeIndex = useMemo(() => {
    if (!displayLines.length) return -1;
    const totalMs = (currentTrack?.durationSeconds ?? 0) * 1000;
    const currentMs = totalMs > 0 ? progress * totalMs : progress * 1000;

    let lastIndex = 0;
    for (let i = 0; i < displayLines.length; i++) {
      if (displayLines[i].timeMs <= currentMs) {
        lastIndex = i;
      } else {
        break;
      }
    }
    return lastIndex;
  }, [displayLines, progress, currentTrack?.durationSeconds]);

  // Scroll active line into view when it changes
  useEffect(() => {
    if (activeIndex < 0) return;
    const el = lineRefs.current[activeIndex];
    if (el && el.scrollIntoView) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [activeIndex]);

  if (!isOpen || !currentTrack) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: 'min(700px, 100%)',
          maxHeight: '80vh',
          background: theme.colors.backgroundElevated,
          borderRadius: 16,
          border: `1px solid ${theme.colors.borderSubtle}`,
          boxShadow: theme.shadows.soft,
          padding: 20,
          display: 'flex',
          flexDirection: 'column',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
          <div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: theme.colors.textPrimary,
              }}
            >
              {currentTrack.title}
            </div>
            <div
              style={{
                fontSize: 13,
                color: theme.colors.textSecondary,
                marginTop: 2,
              }}
            >
              {currentTrack.artist}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              border: 'none',
              borderRadius: 999,
              padding: '4px 10px',
              background: 'transparent',
              color: theme.colors.textSecondary,
              cursor: 'pointer',
              fontSize: 13,
            }}
          >
            Close
          </button>
        </div>

        {loading && (
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: theme.colors.textSecondary,
            }}
          >
            Loading lyrics…
          </div>
        )}

        {!loading && error && (
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: theme.colors.textSecondary,
              fontSize: 14,
            }}
          >
            {error}
          </div>
        )}

        {!loading && !error && (
          <div
            ref={containerRef}
            style={{
              flex: 1,
              overflowY: 'auto',
              paddingRight: 4,
              marginTop: 4,
            }}
          >
            {displayLines.map((line) => {
              const active = line.index === activeIndex;
              return (
                <div
                  key={line.index}
                  ref={(el) => {
                    lineRefs.current[line.index] = el;
                  }}
                  style={{
                    padding: '4px 0',
                    textAlign: 'center',
                    fontSize: active ? 18 : 15,
                    fontWeight: active ? 600 : 400,
                    color: active ? theme.colors.accent : theme.colors.textSecondary,
                    opacity: active ? 1 : 0.7,
                    transition: 'color 0.2s ease, opacity 0.2s ease, font-size 0.2s ease',
                  }}
                >
                  {line.text}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};


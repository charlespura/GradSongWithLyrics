import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  type Firestore,
} from "firebase/firestore";
import { anonymousId } from "./firebase";
import type { Song } from "./songs";

interface Props {
  song: Song;
  database: Firestore | null;
  open: boolean;
  onToggle: () => void;
}

export default function SongCard({ song, database, open, onToggle }: Props) {
  const [lyrics, setLyrics] = useState("Loading lyrics…");
  const [count, setCount] = useState(0);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${import.meta.env.BASE_URL}lyrics/${song.id}.txt`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Lyrics unavailable");
        return response.text();
      })
      .then(setLyrics)
      .catch(() => {
        if (!controller.signal.aborted)
          setLyrics(
            "Lyrics are currently unavailable. Please try again later.",
          );
      });
    return () => controller.abort();
  }, [song.id]);

  useEffect(() => {
    if (!database) return;
    return onSnapshot(
      doc(database, "starCounters", song.id),
      (snapshot) => {
        const value = Number(snapshot.data()?.count ?? 0);
        setCount(Number.isFinite(value) ? value : 0);
        setError("");
      },
      () => setError("Unable to load stars. Please try again later."),
    );
  }, [database, song.id]);

  async function addStar() {
    if (!database || pending) return;
    setPending(true);
    setError("");
    try {
      const counter = doc(database, "starCounters", song.id);
      await runTransaction(database, async (transaction) => {
        const snapshot = await transaction.get(counter);
        const value = Number(snapshot.data()?.count ?? 0);
        transaction.set(
          counter,
          {
            count: (Number.isFinite(value) ? value : 0) + 1,
            updatedAt: serverTimestamp(),
          },
          { merge: true },
        );
      });
      try {
        await addDoc(collection(database, "studentLogs"), {
          type: "star_click",
          songId: song.id,
          anonId: anonymousId(),
          createdAt: serverTimestamp(),
        });
      } catch (logError) {
        console.warn("Star saved, but click logging failed.", logError);
      }
    } catch {
      setError("Could not add your star. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <article
      id={song.id}
      className="overflow-hidden rounded-3xl border border-line bg-card shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none"
    >
      <header className="border-b-2 border-mid bg-header p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="mb-1 text-xl font-extrabold sm:text-[1.4rem]">
              {song.title}
            </h2>
            <p className="text-sm font-medium text-muted">{song.artist}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={addStar}
              disabled={!database || pending}
              aria-label={`Add star to ${song.title}`}
              title={database ? "Add star" : "Stars unavailable"}
              className="flex size-[38px] cursor-pointer items-center justify-center rounded-full border border-mid bg-card text-lg font-extrabold text-accent shadow-sm transition hover:bg-lyrics disabled:cursor-not-allowed disabled:opacity-50"
            >
              ★
            </button>
            <span
              className="min-w-[2ch] text-right text-sm font-bold text-secondary"
              aria-label={`${count} stars`}
              aria-live="polite"
            >
              {count}
            </span>
          </div>
        </div>
        {error && (
          <p role="status" className="mt-2 text-sm text-secondary">
            {error}
          </p>
        )}
      </header>
      <div className="grid gap-4 p-3 sm:p-4 md:grid-cols-2">
        {song.media.map((media) => (
          <div key={media.src} className="min-w-0">
            <h3 className="mb-2 text-[0.95rem] font-semibold">{media.label}</h3>
            <div className="aspect-video overflow-hidden rounded-2xl bg-lyrics">
              {media.local ? (
                <video
                  className="size-full"
                  controls
                  controlsList="nodownload"
                  preload="metadata"
                  aria-label={`${song.title} — ${media.label}`}
                  onContextMenu={(event) => event.preventDefault()}
                >
                  <source
                    src={`${import.meta.env.BASE_URL}${media.src}`}
                    type="video/mp4"
                  />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <iframe
                  className="size-full border-0"
                  src={media.src}
                  title={`${song.title} — ${media.label}`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-mid">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`lyrics-${song.id}`}
          onClick={onToggle}
          className="w-full cursor-pointer bg-header p-4 text-left font-semibold transition hover:bg-mid"
        >
          <span aria-hidden="true">{open ? "▾" : "▸"} </span>Lyrics
        </button>
        <pre
          id={`lyrics-${song.id}`}
          hidden={!open}
          className="max-h-[300px] overflow-y-auto whitespace-pre-wrap bg-lyrics p-4 font-mono text-sm leading-relaxed"
        >
          {lyrics}
        </pre>
      </div>
    </article>
  );
}

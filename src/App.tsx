import { useEffect, useState } from "react";
import type { Firestore } from "firebase/firestore";
import { loadDatabase } from "./firebase";
import SongCard from "./SongCard";
import { songs } from "./songs";

function initialTheme() {
  try {
    const saved = localStorage.getItem("gradsong-theme");
    return (
      saved === "dark" ||
      (saved === "auto" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    );
  } catch {
    return false;
  }
}

export default function App() {
  const [dark, setDark] = useState(initialTheme);
  const [openSong, setOpenSong] = useState<string | null>(null);
  const [database, setDatabase] = useState<Firestore | null>(null);
  const [firebaseStatus, setFirebaseStatus] = useState("Connecting stars…");

  useEffect(() => {
    document.documentElement.classList.toggle("dark-theme", dark);
  }, [dark]);

  useEffect(() => {
    let active = true;
    loadDatabase()
      .then((db) => {
        if (active) {
          setDatabase(db);
          setFirebaseStatus("");
        }
      })
      .catch(() => {
        if (active)
          setFirebaseStatus("Star counters are currently unavailable.");
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => {
      try {
        if (localStorage.getItem("gradsong-theme") === "auto")
          setDark(preference.matches);
      } catch {
        /* Storage is optional. */
      }
    };
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    try {
      localStorage.setItem("gradsong-theme", next ? "dark" : "light");
    } catch {
      /* Keep the theme usable without storage. */
    }
  }

  return (
    <>
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[2rem] bg-card p-4 shadow-lg sm:px-6 sm:py-6">
        <div className="flex min-w-0 items-center gap-4">
          <div
            aria-hidden="true"
            className="flex size-[50px] shrink-0 items-center justify-center rounded-xl border-2 border-gold text-2xl sm:size-[60px]"
          >
            🎓
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight sm:text-xl">
              Bestlink College
            </h1>
            <p className="text-sm font-medium text-secondary">
              Grad Song With Lyrics 2026
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
          title={`Switch to ${dark ? "light" : "dark"} mode`}
          className="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gold text-xl shadow-md transition hover:scale-110 print:hidden"
        >
          {dark ? "☀️" : "🌙"}
        </button>
      </header>
      <main className="mx-auto max-w-[1400px]">
        <p className="border-t border-line pt-4 text-sm text-secondary print:hidden">
          💡 Tip: Click <strong>Lyrics</strong> to show/hide.
        </p>
        {firebaseStatus && (
          <p role="status" className="mt-2 text-sm text-secondary">
            {firebaseStatus}
          </p>
        )}
        <section
          aria-label="Songs"
          className="my-8 grid grid-cols-1 items-start gap-6 md:gap-8 lg:grid-cols-2"
        >
          {songs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              database={database}
              open={openSong === song.id}
              onToggle={() =>
                setOpenSong((current) => (current === song.id ? null : song.id))
              }
            />
          ))}
        </section>
        <footer className="mt-12 rounded-3xl border-t-2 border-mid bg-card px-4 py-8 text-center text-sm leading-loose text-secondary">
          <p className="my-2">
            © <strong>Bestlink College GradSongWithLyrics 2026</strong> |
            Created by <strong>Charles Pura</strong>
          </p>
          <p className="my-2">
            🌐 <strong>GitHub:</strong>{" "}
            <a
              className="font-semibold text-accent hover:text-gold hover:underline"
              href="https://github.com/charlespura/GradSongWithLyrics"
              target="_blank"
              rel="noopener noreferrer"
            >
              GradSongWithLyrics
            </a>
          </p>
          <p className="my-2">
            All content (lyrics, videos, and media) is owned by their rightful
            owners. This site is for educational and personal use only. Credits
            to the original artists, composers, and creators.
          </p>
        </footer>
      </main>
    </>
  );
}

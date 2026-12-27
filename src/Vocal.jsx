// Lecteur de message vocal : lecture, avancement et durée (le lecteur du navigateur est écrasé sur iPhone).
import { useEffect, useRef, useState } from "react";

const mmss = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");

export function Vocal({ src, duree }) {
  const son = useRef(null);
  const [joue, setJoue] = useState(false);
  const [pos, setPos] = useState(0);
  const [total, setTotal] = useState(duree || 0);
  const [erreur, setErreur] = useState(false);
  useEffect(() => () => son.current?.pause(), []);

  function basculer() {
    const a = son.current;
    if (!a.paused) return a.pause();
    // Un seul vocal à la fois.
    document.querySelectorAll(".vocal audio").forEach((x) => { if (x !== a) x.pause(); });
    setErreur(false);
    a.play().catch((e) => { if (e.name !== "AbortError") setErreur(true); });
  }
  return (
    <span className="vocal">
      <audio ref={son} src={src} preload="none"
        onPlay={() => setJoue(true)} onPause={() => setJoue(false)}
        onEnded={() => { setJoue(false); setPos(0); if (son.current) son.current.currentTime = 0; }}
        onLoadedMetadata={(e) => { if (!duree && Number.isFinite(e.target.duration)) setTotal(e.target.duration); }}
        onTimeUpdate={(e) => setPos(e.target.currentTime)} />
      <button type="button" onClick={basculer} aria-label={joue ? "Mettre en pause" : "Écouter le message vocal"}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">{joue ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4v16l13-8z" />}</svg>
      </button>
      <input type="range" min="0" max={total || 1} step="0.1" value={Math.min(pos, total || 1)} aria-label="Avancement" aria-valuetext={mmss(pos)}
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => { const v = Number(e.target.value); setPos(v); if (son.current.readyState > 0) son.current.currentTime = v; }} />
      <small>{erreur ? "Illisible" : mmss(joue || pos ? pos : total)}</small>
    </span>
  );
}

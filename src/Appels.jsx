// Appels audio et vidéo entre amis (WebRTC). Côté base : supabase/migrations/20261227_appels.sql.
// Déroulé : l'appelant fait sonner → l'autre décroche → l'appelant envoie une offre → l'autre répond.
// Rien n'est échangé (ni adresse, ni micro, ni caméra) tant que l'autre n'a pas décroché.
import { useEffect, useRef, useState } from "react";
import { supabase } from "./supabase.js";
import { confirmer } from "./Dialogues.jsx";
import { Avatar, useAvatars } from "./avatar.jsx";
import { bloquer } from "./Prives.jsx";

const SONNERIE = 45000; // durée maximale de la sonnerie
const STUN = [{ urls: ["stun:stun.cloudflare.com:3478", "stun:stun.l.google.com:19302"] }];
const VIDEO = { width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 24, max: 30 } };
const DEBIT_VIDEO = 500000; // bits/s : ménage le forfait des élèves

let lanceur = null;
// Lance un appel depuis n'importe quel écran. ami = { id, username }
export function appeler(ami, video) { lanceur?.(ami, video); }

export function BoutonsAppel({ ami }) {
  return (
    <span className="appel-boutons">
      <button type="button" onClick={() => appeler(ami, false)} aria-label={"Appeler @" + ami.username}><Icone nom="tel" /></button>
      <button type="button" onClick={() => appeler(ami, true)} aria-label={"Appel vidéo avec @" + ami.username}><Icone nom="cam" /></button>
    </span>
  );
}

const TRACES = {
  tel: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />,
  cam: <><rect x="2" y="6" width="13" height="12" rx="3" /><path d="m15 11 6-3.5v9L15 13" /></>,
  mic: <><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v4" /></>,
  tourner: <><path d="M20 11a8 8 0 0 0-14.3-4L3 9.5M4 13a8 8 0 0 0 14.3 4l2.7-2.5" /><path d="M3 4v5.5h5.5M21 20v-5.5h-5.5" /></>,
};
function Icone({ nom, barre }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {TRACES[nom]}{barre && <path d="M3 3l18 18" />}
    </svg>
  );
}

async function rpc(nom, args) {
  const { data, error } = await supabase.rpc(nom, args);
  if (error) throw new Error(error.code === "PGRST202" ? "Les appels arrivent très bientôt." : error.message || "Appel impossible.");
  return data;
}

async function serveursIce() {
  try {
    const { data } = await supabase.auth.getSession();
    const r = await fetch("/api/turn", {
      method: "POST",
      headers: { authorization: "Bearer " + data.session.access_token },
      signal: AbortSignal.timeout(5000),
    });
    const { iceServers } = await r.json();
    return [...STUN, ...(iceServers || [])];
  } catch { return STUN; }
}

async function prendreMedias(video) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error("Ton navigateur ne permet pas les appels.");
  const audio = { echoCancellation: true, noiseSuppression: true };
  try {
    return await navigator.mediaDevices.getUserMedia({ audio, video: video ? { ...VIDEO, facingMode: "user" } : false });
  } catch (e) {
    if (e.name === "NotFoundError") throw new Error(video ? "Micro ou caméra introuvable." : "Micro introuvable.");
    if (e.name === "NotReadableError") throw new Error("Le micro ou la caméra est déjà utilisé par une autre appli.");
    throw new Error(video ? "Autorise le micro et la caméra pour passer un appel vidéo." : "Autorise le micro pour passer un appel.");
  }
}

// Sonnerie générée (aucun fichier à télécharger). Renvoie une fonction pour l'arrêter.
function sonner(entrant) {
  let ctx;
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { /* sans son */ }
  const bip = () => {
    if (entrant) navigator.vibrate?.([400, 200, 400]);
    if (!ctx) return;
    ctx.resume?.().catch(() => {});
    (entrant ? [0, 0.25, 0.5] : [0]).forEach((t, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      const t0 = ctx.currentTime + t, d = entrant ? 0.2 : 1;
      o.frequency.value = entrant ? [660, 880, 660][i] : 440;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(entrant ? 0.2 : 0.06, t0 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
      o.connect(g).connect(ctx.destination);
      o.start(t0); o.stop(t0 + d);
    });
  };
  bip();
  const t = setInterval(bip, entrant ? 2000 : 3500);
  return () => { clearInterval(t); navigator.vibrate?.(0); ctx?.close().catch(() => {}); };
}

const duree = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");

export default function Appels({ user }) {
  // vue : null | { phase: "prepare"|"appelle"|"entrant"|"connexion"|"parle"|"fin", ami, video, message }
  const [vue, setVue] = useState(null);
  const [micro, setMicro] = useState(true);
  const [camera, setCamera] = useState(false);
  const [cameraDistante, setCameraDistante] = useState(false);
  const [secondes, setSecondes] = useState(0);
  const appel = useRef(null); // l'appel en cours : connexion, flux, minuteries
  const refLocal = useRef(null);
  const refDistant = useRef(null);
  const refSon = useRef(null);
  const boite = useRef(null);
  const photos = useAvatars([vue?.ami?.id]);

  const actuel = (c) => appel.current === c;
  const maj = (c, x) => { if (actuel(c)) setVue((v) => (v ? { ...v, ...x } : v)); };

  function creer(ami, video, appelant) {
    document.querySelectorAll("video,audio").forEach((m) => m.pause());
    const c = { ami, video, appelant, id: null, pc: null, flux: null, distant: new MediaStream(), dernier: 0, attente: [], file: Promise.resolve(), envois: Promise.resolve(), minuteries: [], arretSon: null };
    appel.current = c;
    setMicro(true); setCamera(false); setCameraDistante(false); setSecondes(0);
    return c;
  }

  // Ferme tout de notre côté ; prévient l'autre si besoin.
  function finir(c, message = "", prevenir = true) {
    if (!actuel(c)) return;
    appel.current = null;
    c.arretSon?.();
    c.minuteries.forEach((t) => { clearInterval(t); clearTimeout(t); });
    if (c.canal) supabase.removeChannel(c.canal);
    c.flux?.getTracks().forEach((t) => t.stop());
    if (c.pc) { c.pc.onconnectionstatechange = null; c.pc.close(); }
    c.verrou?.release().catch(() => {});
    if (prevenir && c.id) rpc("terminer_appel", { p_appel: c.id }).catch(() => {});
    if (!message) return setVue(null);
    setVue((v) => (v ? { ...v, phase: "fin", message } : v));
    setTimeout(() => { if (!appel.current) setVue((v) => (v?.phase === "fin" ? null : v)); }, 3500);
  }

  function envoyer(c, donnees) {
    c.envois = c.envois.then(() => actuel(c) && rpc("envoyer_signal", { p_appel: c.id, p_donnees: donnees })).catch(() => {});
  }

  async function offrir(c, relancer) {
    const offre = await c.pc.createOffer({ iceRestart: !!relancer });
    await c.pc.setLocalDescription(offre);
    envoyer(c, { description: { type: offre.type, sdp: offre.sdp } });
  }

  async function connecter(c) {
    const iceServers = await serveursIce();
    if (!actuel(c)) return;
    const pc = c.pc = new RTCPeerConnection({ iceServers });
    const piste = (genre) => c.flux.getTracks().find((t) => t.kind === genre) || null;
    if (c.appelant) {
      pc.addTransceiver(piste("audio"), { direction: "sendrecv" });
      if (c.video) pc.addTransceiver(piste("video") || "video", { direction: "sendrecv", sendEncodings: [{ maxBitrate: DEBIT_VIDEO }] });
    }
    pc.ontrack = (e) => {
      c.distant.addTrack(e.track);
      brancher();
    };
    // Les adresses trouvées partent par petits paquets.
    let lot = [], t = null;
    pc.onicecandidate = (e) => {
      if (e.candidate) lot.push(e.candidate.toJSON());
      if (t || !lot.length) return;
      t = setTimeout(() => { t = null; envoyer(c, { candidats: lot }); lot = []; }, 150);
      c.minuteries.push(t);
    };
    pc.onconnectionstatechange = () => {
      const e = pc.connectionState;
      if (e === "connected") {
        clearTimeout(c.delai); c.delai = null;
        if (!c.debut) {
          c.debut = Date.now();
          c.minuteries.push(setInterval(() => setSecondes(Math.floor((Date.now() - c.debut) / 1000)), 1000));
        }
        maj(c, { phase: "parle", message: "" });
        envoyer(c, { camera: !!c.cameraActive });
      } else if (e === "disconnected" || e === "failed") {
        maj(c, { message: "Reconnexion…" });
        if (!c.delai) c.minuteries.push(c.delai = setTimeout(() => finir(c, "La connexion a été perdue."), 20000));
        if (e === "failed" && c.appelant) offrir(c, true).catch(() => {});
      }
    };
    c.minuteries.push(c.delai = setTimeout(() => finir(c, "Connexion impossible. Essaie avec un autre réseau (Wi-Fi ou 4G)."), 30000));
    navigator.wakeLock?.request("screen").then((v) => { if (actuel(c)) c.verrou = v; else v.release(); }).catch(() => {});
    if (c.appelant) await offrir(c);
    // Les signaux arrivés pendant la préparation.
    synchroniser(c);
  }

  async function recevoir(c, d) {
    if (typeof d.camera === "boolean") { if (actuel(c)) setCameraDistante(d.camera); return; }
    if (d.description) {
      await c.pc.setRemoteDescription(d.description);
      if (d.description.type === "offer") {
        for (const tr of c.pc.getTransceivers()) {
          const genre = tr.receiver.track.kind;
          tr.direction = "sendrecv";
          const p = c.flux.getTracks().find((x) => x.kind === genre);
          if (p && !tr.sender.track) await tr.sender.replaceTrack(p);
        }
        const rep = await c.pc.createAnswer();
        await c.pc.setLocalDescription(rep);
        envoyer(c, { description: { type: rep.type, sdp: rep.sdp } });
        limiterDebit(c.pc);
      }
      const attente = c.attente; c.attente = [];
      for (const x of attente) await c.pc.addIceCandidate(x).catch(() => {});
    }
    for (const x of d.candidats || []) {
      if (c.pc.remoteDescription) await c.pc.addIceCandidate(x).catch(() => {});
      else c.attente.push(x);
    }
  }

  // Lit l'état de l'appel et les nouveaux signaux. Déclenchée par le temps réel, et par une
  // vérification régulière au cas où un événement se perd.
  function synchroniser(c) {
    c.file = c.file.then(async () => {
      if (!actuel(c) || !c.id) return;
      const { data: a, error } = await supabase.from("appels").select("statut").eq("id", c.id).maybeSingle();
      if (error || !actuel(c)) return;
      if (!a) return finir(c, "Appel terminé.", false);
      if (a.statut === "refuse") return finir(c, "Appel refusé.", false);
      if (a.statut === "manque") return finir(c, "Pas de réponse.", false);
      if (a.statut === "termine") return finir(c, "Appel terminé.", false);
      if (a.statut !== "en_cours") return;
      if (c.appelant && !c.accepte) {
        c.accepte = true;
        c.arretSon?.(); c.arretSon = null;
        clearTimeout(c.finSonnerie);
        maj(c, { phase: "connexion" });
        connecter(c).catch(() => finir(c, "Connexion impossible."));
        return;
      }
      if (!c.appelant && !c.decroche) return finir(c, "Tu as répondu sur un autre appareil.", false);
      if (!c.pc) return;
      const { data: s } = await supabase.from("appels_signaux").select("id, donnees").eq("appel_id", c.id).neq("auteur", user.id).gt("id", c.dernier).order("id");
      for (const x of s || []) {
        if (!actuel(c)) return;
        c.dernier = x.id;
        await recevoir(c, x.donnees);
      }
    }).catch((e) => console.error("Appel :", e));
  }

  function suivre(c) {
    c.canal = supabase.channel("appel-" + c.id)
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "appels", filter: "id=eq." + c.id }, () => synchroniser(c))
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "appels_signaux", filter: "appel_id=eq." + c.id }, () => synchroniser(c))
      .subscribe((etat) => { if (etat === "SUBSCRIBED") synchroniser(c); });
    c.minuteries.push(setInterval(() => synchroniser(c), 4000));
    c.minuteries.push(setInterval(() => { if (c.pc) rpc("maintenir_appel", { p_appel: c.id }).catch(() => {}); }, 20000));
  }

  async function lancer(ami, video) {
    if (appel.current) return;
    const c = creer(ami, video, true);
    setVue({ phase: "prepare", ami, video, message: "" });
    try {
      const flux = await prendreMedias(video);
      if (!actuel(c)) return flux.getTracks().forEach((t) => t.stop());
      c.flux = flux; c.cameraActive = video; setCamera(video); brancher();
      const id = await rpc("lancer_appel", { p_ami: ami.id, p_video: video });
      if (!actuel(c)) return void rpc("terminer_appel", { p_appel: id }).catch(() => {});
      c.id = id;
      maj(c, { phase: "appelle" });
      c.arretSon = sonner(false);
      c.minuteries.push(c.finSonnerie = setTimeout(() => finir(c, "Pas de réponse."), SONNERIE));
      suivre(c);
    } catch (e) { finir(c, e.message); }
  }

  async function decrocher(avecCamera) {
    const c = appel.current;
    if (!c || c.appelant || c.decroche) return;
    c.decroche = true;
    c.arretSon?.(); c.arretSon = null;
    clearTimeout(c.finSonnerie);
    maj(c, { phase: "connexion" });
    try {
      const flux = await prendreMedias(avecCamera);
      if (!actuel(c)) return flux.getTracks().forEach((t) => t.stop());
      c.flux = flux; c.cameraActive = avecCamera; setCamera(avecCamera); brancher();
      try { await rpc("decrocher_appel", { p_appel: c.id }); }
      catch (e) { return finir(c, e.message, false); }
      if (!actuel(c)) return;
      await connecter(c);
    } catch (e) { finir(c, e.message); }
  }

  // Appels entrants : en direct, et vérifiés au retour sur l'appli.
  useEffect(() => {
    let actif = true;
    async function verifier() {
      if (appel.current) return;
      const { data: a } = await supabase.from("appels").select("id, de, video, cree_le").eq("vers", user.id).eq("statut", "sonne")
        .gt("cree_le", new Date(Date.now() - SONNERIE).toISOString()).order("cree_le", { ascending: false }).limit(1).maybeSingle();
      if (!a || !actif || appel.current) return;
      const { data: p } = await supabase.from("profiles").select("id, username").eq("id", a.de).maybeSingle();
      if (!p || !actif || appel.current) return;
      const c = creer(p, a.video, false);
      c.id = a.id;
      setVue({ phase: "entrant", ami: p, video: a.video, message: "" });
      c.arretSon = sonner(true);
      c.minuteries.push(c.finSonnerie = setTimeout(() => finir(c, "Appel manqué.", false), SONNERIE));
      suivre(c);
    }
    const canal = supabase.channel("appels-de-" + user.id)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "appels", filter: "vers=eq." + user.id }, verifier)
      .subscribe((etat) => { if (etat === "SUBSCRIBED") verifier(); });
    const retour = () => { if (document.visibilityState === "visible") verifier(); };
    document.addEventListener("visibilitychange", retour);
    // Fermer la page raccroche.
    const partir = () => { if (appel.current) finir(appel.current); };
    window.addEventListener("pagehide", partir);
    lanceur = lancer;
    return () => {
      actif = false; lanceur = null;
      supabase.removeChannel(canal);
      document.removeEventListener("visibilitychange", retour);
      window.removeEventListener("pagehide", partir);
      partir();
    };
  }, [user.id]);

  // Relie les flux aux balises <video> dès qu'elles existent.
  function brancher() {
    const c = appel.current;
    if (!c) return;
    const poser = (el, flux) => { if (el && flux && el.srcObject !== flux) el.srcObject = flux; el?.play?.().catch(() => {}); };
    poser(refLocal.current, c.flux);
    poser(refDistant.current, c.distant);
    poser(refSon.current, c.distant);
  }
  useEffect(brancher, [vue?.phase, camera]);
  useEffect(() => { if (vue) boite.current?.focus(); }, [!!vue]);

  function basculerMicro() {
    const p = appel.current?.flux?.getAudioTracks()[0];
    if (p) { p.enabled = !p.enabled; setMicro(p.enabled); }
  }

  // Change la piste vidéo envoyée. Caméra coupée = vraiment éteinte (voyant compris).
  async function changerCamera(allumer, sens) {
    const c = appel.current;
    if (!c?.flux || c.occupe) return;
    c.occupe = true;
    const envoi = c.pc?.getTransceivers().find((t) => t.receiver.track.kind === "video")?.sender;
    try {
      c.flux.getVideoTracks().forEach((t) => { t.stop(); c.flux.removeTrack(t); });
      let piste = null;
      if (allumer) {
        const f = await navigator.mediaDevices.getUserMedia({ video: { ...VIDEO, facingMode: sens || c.sens || "user" } });
        piste = f.getVideoTracks()[0];
        if (!actuel(c)) return piste.stop();
        c.sens = sens || c.sens || "user";
        c.flux.addTrack(piste);
      }
      await envoi?.replaceTrack(piste);
      c.cameraActive = !!piste;
    } catch { c.cameraActive = false; envoi?.replaceTrack(null).catch(() => {}); maj(c, { message: "Caméra indisponible." }); }
    finally { c.occupe = false; }
    if (!actuel(c)) return;
    setCamera(c.cameraActive);
    brancher();
    if (c.pc) envoyer(c, { camera: c.cameraActive });
  }

  async function bloquerAmi() {
    const c = appel.current;
    if (!c || !(await confirmer("Bloquer @" + c.ami.username + " ? L’appel s’arrête et cet élève ne pourra plus t’écrire ni t’appeler.", "Bloquer"))) return;
    try { await bloquer(user.id, c.ami.id); finir(c, "Élève bloqué."); }
    catch (e) { maj(c, { message: e.message }); }
  }

  if (!vue) return null;
  const { phase, ami, video, message } = vue;
  const enLigne = phase === "connexion" || phase === "parle";
  const image = phase === "parle" && video && cameraDistante;
  const etat = message || {
    prepare: "Autorise l’accès si ton téléphone le demande…",
    appelle: "Ça sonne…",
    entrant: video ? "Appel vidéo entrant" : "Appel audio entrant",
    connexion: "Connexion…",
    parle: duree(secondes),
  }[phase];

  return (
    <div className={"appel" + (image ? " avec-image" : "")} role="dialog" aria-modal="true" aria-label={"Appel avec @" + ami.username} ref={boite} tabIndex={-1}>
      <video ref={refDistant} className="appel-distant" autoPlay playsInline muted hidden={!image} />
      <audio ref={refSon} autoPlay />
      {video && camera && phase !== "fin" && <video ref={refLocal} className={"appel-local" + (appel.current?.sens === "environment" ? "" : " miroir")} autoPlay playsInline muted />}
      <div className="appel-qui">
        {!image && <Avatar nom={ami.username} url={photos[ami.id]} taille="grand" />}
        <strong>@{ami.username}</strong>
        <span role={phase === "parle" && !message ? undefined : "status"}>{etat}</span>
      </div>
      {phase === "entrant" && (
        <div className="appel-actions">
          <div><button type="button" className="rond rouge" onClick={() => finir(appel.current)} aria-label="Refuser"><Icone nom="tel" /></button><small>Refuser</small></div>
          <div><button type="button" className="rond vert" onClick={() => decrocher(false)} aria-label={video ? "Répondre sans caméra" : "Répondre"}><Icone nom="tel" /></button><small>{video ? "Sans caméra" : "Répondre"}</small></div>
          {video && <div><button type="button" className="rond vert" onClick={() => decrocher(true)} aria-label="Répondre avec la caméra"><Icone nom="cam" /></button><small>Vidéo</small></div>}
        </div>
      )}
      {(phase === "prepare" || phase === "appelle" || enLigne) && (
        <div className="appel-actions">
          {phase !== "prepare" && <button type="button" className={"rond" + (micro ? "" : " coupe")} onClick={basculerMicro} aria-pressed={!micro} aria-label="Couper le micro"><Icone nom="mic" barre={!micro} /></button>}
          {video && phase === "parle" && <button type="button" className={"rond" + (camera ? "" : " coupe")} onClick={() => changerCamera(!camera)} aria-pressed={!camera} aria-label="Couper la caméra"><Icone nom="cam" barre={!camera} /></button>}
          {video && phase === "parle" && camera && <button type="button" className="rond" onClick={() => changerCamera(true, appel.current?.sens === "environment" ? "user" : "environment")} aria-label="Changer de caméra"><Icone nom="tourner" /></button>}
          <button type="button" className="rond rouge" onClick={() => finir(appel.current)} aria-label="Raccrocher"><Icone nom="tel" /></button>
        </div>
      )}
      {(phase === "entrant" || enLigne) && <button type="button" className="appel-bloquer" onClick={bloquerAmi}>🚫 Bloquer</button>}
    </div>
  );
}

function limiterDebit(pc) {
  for (const s of pc.getSenders()) {
    if (s.track?.kind !== "video") continue;
    const p = s.getParameters();
    if (!p.encodings?.length) continue;
    p.encodings[0].maxBitrate = DEBIT_VIDEO;
    s.setParameters(p).catch(() => {});
  }
}

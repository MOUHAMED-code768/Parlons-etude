// Membres d'un groupe : les voir, inviter ses amis (administrateur du groupe), quitter.
import { useEffect, useState } from "react";
import { supabase } from "./supabase.js";
import { confirmer } from "./Dialogues.jsx";

export default function Membres({ groupe, user, voir, quitte }) {
  const [membres, setMembres] = useState(null);
  const [amis, setAmis] = useState([]);
  const [msg, setMsg] = useState("");
  const admin = !!membres?.some((m) => m.user_id === user.id && m.role === "admin");

  async function charger() {
    const { data, error } = await supabase.from("group_members").select("user_id, role, profiles(username)").eq("group_id", groupe.id).order("joined_at");
    if (error) return setMsg("Impossible de charger les membres. Réessaie.");
    setMembres(data || []);
    if (!(data || []).some((m) => m.user_id === user.id && m.role === "admin")) return;
    const [{ data: a }, { data: b }] = await Promise.all([
      supabase.from("follows").select("followed_id").eq("follower_id", user.id),
      supabase.from("follows").select("follower_id").eq("followed_id", user.id),
    ]);
    const meSuivent = new Set((b || []).map((x) => x.follower_id)), dedans = new Set(data.map((m) => m.user_id));
    const ids = (a || []).map((x) => x.followed_id).filter((id) => meSuivent.has(id) && !dedans.has(id));
    const { data: p } = ids.length ? await supabase.from("profiles").select("id, username").in("id", ids).order("username") : { data: [] };
    setAmis(p || []);
  }
  useEffect(() => { charger(); }, [groupe.id]);

  async function inviter(ami) {
    const { error } = await supabase.from("group_members").insert({ group_id: groupe.id, user_id: ami.id, role: "member" });
    setMsg(error ? "Impossible d’ajouter @" + ami.username + "." : "@" + ami.username + " est dans le groupe.");
    if (!error) charger();
  }
  async function quitter() {
    if (!(await confirmer("Quitter « " + groupe.name + " » ?", "Quitter"))) return;
    const { error } = await supabase.from("group_members").delete().eq("group_id", groupe.id).eq("user_id", user.id);
    if (error) return setMsg("Impossible de quitter le groupe. Réessaie.");
    quitte();
  }

  return (
    <div className="membres">
      {msg && <p role="status">{msg}</p>}
      {!membres && !msg && <p>Chargement…</p>}
      {(membres || []).map((m) => (
        <button type="button" className="membre" key={m.user_id} onClick={() => voir(m.user_id)}>@{m.profiles?.username || "élève"}{m.role === "admin" && <small>administrateur</small>}</button>
      ))}
      {admin && (
        <>
          <h3>Inviter un ami</h3>
          {amis.length === 0 && <p>Tu peux ajouter les élèves que tu suis et qui te suivent. Pour l’instant, il n’y a personne à ajouter.</p>}
          {amis.map((a) => <div className="membre" key={a.id}>@{a.username}<button type="button" onClick={() => inviter(a)}>Ajouter</button></div>)}
        </>
      )}
      {membres && !admin && <button type="button" className="lien danger" onClick={quitter}>Quitter le groupe</button>}
    </div>
  );
}

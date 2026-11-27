import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ThemeSwitch } from "../theme";

export const reduced = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

// Fire icon — Material Design Icons "mdi-fire" by Pictogrammers,
// Apache 2.0 (https://pictogrammers.com). Inlined as a component, NOT
// an asset file, so the flame takes the THEME colors: outer flame
// var(--red), hot core var(--orange) — it re-colors itself for
// antani, puppa, ember and warm alike.
export function FireGlyph({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24"
         role="img" aria-label="burning fire"
         style={{ display: "inline-block" }}>
      <path fill="var(--red)"
            d="M 17.66,11.2 C 17.43,10.9 17.15,10.64 16.89,10.38 16.22,9.78 15.46,9.35 14.82,8.72 13.33,7.26 13,4.85 13.95,3 13,3.23 12.17,3.75 11.46,4.32 8.87,6.4 7.85,10.07 9.07,13.22 c 0.04,0.1 0.08,0.2 0.08,0.33 0,0.22 -0.15,0.42 -0.35,0.5 C 8.57,14.15 8.33,14.09 8.14,13.93 8.08,13.88 8.04,13.83 8,13.76 6.87,12.33 6.69,10.28 7.45,8.64 5.78,10 4.87,12.3 5,14.47 c 0.06,0.5 0.12,1 0.29,1.5 0.14,0.6 0.41,1.2 0.71,1.73 1.08,1.73 2.95,2.97 4.96,3.22 2.14,0.27 4.43,-0.12 6.07,-1.6 1.83,-1.66 2.47,-4.32 1.53,-6.6 L 18.43,12.46 C 18.22,12 17.66,11.2 17.66,11.2 m -3.16,6.3 c -0.28,0.24 -0.74,0.5 -1.1,0.6 -1.12,0.4 -2.24,-0.16 -2.9,-0.82 1.19,-0.28 1.9,-1.16 2.11,-2.05 0.17,-0.8 -0.15,-1.46 -0.28,-2.23 -0.12,-0.74 -0.1,-1.37 0.17,-2.06 0.19,0.38 0.39,0.76 0.63,1.06 0.77,1 1.98,1.44 2.24,2.8 0.04,0.14 0.06,0.28 0.06,0.43 0.03,0.82 -0.33,1.72 -0.93,2.27 z" />
      <path fill="var(--orange)"
            d="m 14.489446,17.515831 c -0.28,0.24 -0.74,0.5 -1.1,0.6 -1.12,0.4 -2.24,-0.16 -2.9,-0.82 1.19,-0.28 1.9,-1.16 2.11,-2.05 0.17,-0.8 -0.15,-1.46 -0.28,-2.23 -0.12,-0.74 -0.1,-1.37 0.17,-2.06 0.19,0.38 0.39,0.76 0.63,1.06 0.77,1 1.98,1.44 2.24,2.8 0.04,0.14 0.06,0.28 0.06,0.43 0.03,0.82 -0.33,1.72 -0.93,2.27 z" />
    </svg>
  );
}

export function Masthead() {
  return (
    <header style={{ display: "flex", justifyContent: "space-between",
                     alignItems: "center", flexWrap: "wrap", gap: 8 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center",
                    flexWrap: "wrap" }}>
        {/* brand mark: the fire rides the title on every page —
            themeable via FireGlyph (var tokens) */}
        <Link to="/" aria-label="burnafter.it home">
          <FireGlyph size={26} />
        </Link>
        <Link to="/" className="big"
              style={{ fontSize: "clamp(20px,5vw,30px)",
                       textDecoration: "none", color: "inherit" }}>
          burnafter·it
        </Link>
        <nav style={{ display: "inline-flex", gap: 6, flexWrap: "wrap" }}>
          <Link to="/create" className="bevel"
                style={{ fontSize: 10, padding: "8px 10px", minHeight: 0 }}>
            ► SHOUT
          </Link>
          <Link to="/chat" className="bevel"
                style={{ fontSize: 10, padding: "8px 10px", minHeight: 0 }}>
            💬 CHAT
          </Link>
          <Link to="/call" className="bevel"
                style={{ fontSize: 10, padding: "8px 10px", minHeight: 0 }}>
            📞 PHONE
          </Link>
          <Link to="/studio" className="bevel"
                style={{ fontSize: 10, padding: "8px 10px", minHeight: 0 }}>
            ● GO LIVE
          </Link>
        </nav>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center",
                    flexWrap: "wrap" }}>
        <ThemeSwitch />
        <span className="chip live">
          <span className="lamp blink" /> ON AIR SINCE 2006
        </span>
      </div>
    </header>
  );
}

function Step({ n, title, children }) {
  return (
    <div className="panel" style={{ flex: "1 1 240px" }}>
      <div className="sec-label">STEP {n}</div>
      <h2 style={{ fontFamily: "'Silkscreen', monospace", fontSize: 15,
                   margin: "6px 0" }}>{title}</h2>
      <p className="dim small">{children}</p>
    </div>
  );
}

function StatBox({ value, label, note }) {
  return (
    <div className="panel" style={{ flex: "1 1 150px", textAlign: "center",
                                    padding: "14px 10px" }}>
      <div className="lcd" style={{ display: "inline-block" }}>
        <span className="counter">{value}</span>
      </div>
      <div className="sec-label" style={{ marginTop: 8 }}>{label}</div>
      {note && <div className="dim" style={{ fontSize: 10 }}>{note}</div>}
    </div>
  );
}

function StatsStrip() {
  const [liveNow, setLiveNow] = useState(null);
  const [chatNow, setChatNow] = useState(null);
  const [callNow, setCallNow] = useState(null);
  const [shoutsAlive, setShoutsAlive] = useState(null);
  useEffect(() => {
    fetch("/live/stats")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) => {
        setLiveNow(j.live_now);
        setChatNow(j.chat_now);
        setCallNow(j.call_now);
        setShoutsAlive(j.shouts_alive);
      })
      .catch(() => {});
  }, []);
  return (
    <section>
      <div className="sec-label">ON THE WIRE</div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 10 }}>
        <StatBox value={shoutsAlive ?? "—"} label="SHOUTS NOT BURNED YET" note="real, live" />
        <StatBox value={liveNow ?? "—"} label="ON AIR NOW" note="real, live" />
        <StatBox value={chatNow ?? "—"} label="CHAT ROOMS OPEN" note="real, live" />
        <StatBox value={callNow ?? "—"} label="CALLS ON THE TAPE" note="real, live" />
        <StatBox value="∞" label="SHOUTS BURNED" note="unknowable by design" />
        <StatBox value="0" label="MESSAGES STORED FOREVER" note="we keep nothing" />
      </div>
      <p className="dim small" style={{ marginTop: 8 }}>
        four of these are live counters; two are the honest truth —
        we can't count burned shouts BECAUSE they're gone, and we store
        nothing forever because nothing exists to store. capito?
      </p>
    </section>
  );
}

export default function HomePage() {
  const [roomUrl, setRoomUrl] = useState("");
  const [roomErr, setRoomErr] = useState("");

  async function makeRoom() {
    setRoomErr("");
    try {
      const r = await fetch("/live", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "chat", maxhours: 4, cap: null }),
      });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || "room failed");
      const j = await r.json();
      setRoomUrl(location.origin + j.listener_url);
    } catch (e) {
      setRoomErr(e.message);
    }
  }

  return (
    <main>
      <Masthead />
      <section style={{ textAlign: "center", padding: "40px 0" }}>
        <h1>
          SHOUT IT ONCE.<br />
          <span style={{ color: "var(--headline-accent)" }}>THEN IT BURNS.</span>
        </h1>
        <p className="dim" style={{ margin: "14px 0 22px" }}>
          no accounts · no tracking · links die on purpose — capito?
        </p>
        <Link to="/create" className="bevel primary" style={{ fontSize: 16 }}>
          ► SHARE EPHEMERAL CONTENT
        </Link>{" "}
        <Link to="/studio" className="bevel" style={{ fontSize: 16 }}>
          ● GO LIVE
        </Link>{" "}
        <Link to="/chat" className="bevel" style={{ fontSize: 16 }}>
          💬 CHAT ROOM
        </Link>{" "}
        <Link to="/call" className="bevel" style={{ fontSize: 16 }}>
          📞 PHONE CALL
        </Link>
      </section>

      <StatsStrip />

      <section>
        <div className="sec-label">HOW IT WORKS</div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap",
                      marginTop: 10 }}>
          <Step n="1" title="SHOUT IT">
            Text, photo, audio or video. Pick the fuse: N views or T
            minutes — whichever runs out first burns the tape.
          </Step>
          <Step n="2" title="SHARE THE LINK">
            You get one secret URL and its QR. No resend, no backup:
            the link you get is the only key.
          </Step>
          <Step n="3" title="IT BURNS">
            The play IS the burn — no takebacks. When the fuse runs
            out, all that's left is ash and a "Burned!".
          </Step>
        </div>
      </section>

      <section>
        <div className="panel" style={{ transform: "rotate(-.6deg)" }}>
          <div className="sec-label">THE FINE PRINT · HONESTLY</div>
          <p style={{ marginTop: 8 }}>
            THINGS WE CANNOT DO FOR YOU: recover a lost link, un-burn a
            shout, resend it, read it ourselves, or know it ever existed.
            There is no database of your stuff — there's barely a
            database at all. Ephemeral means ephemeral, capito?
          </p>
          <p className="dim small" style={{ marginTop: 8 }}>
            limits: text ≤ 10 KB · photo ≤ 5 MB · audio ≤ 25 MB ·
            video ≤ 50 MB · views 1–100 · lifetime 1 min – 24 h ·
            default fuse 4 h
          </p>
        </div>
      </section>

      <footer className="dim small" style={{ padding: "20px 0",
                 borderTop: "2px solid var(--ink)" }}>
        burnafter.it — revived 2026 · a 2006 hobby radio app that grew
        up · puppa-powered · fire icon:{" "}
        <a href="https://pictogrammers.com" target="_blank" rel="noreferrer">
          Material Design Icons</a> (Apache 2.0) ·{" "}
        <Link to="/privacy">privacy</Link>
      </footer>
    </main>
  );
}

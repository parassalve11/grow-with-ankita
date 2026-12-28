"use client";
import { useEffect, useRef } from "react";
import { Brush } from "./Art";

const KEY = "gwa_welcome_seen";

// Opens once per browser session, so it does not annoy people who come back to the page.
export default function Welcome({ bytefx }) {
  const box = useRef(null);

  useEffect(() => {
    try { if (sessionStorage.getItem(KEY)) return; } catch { return; }
    const timer = setTimeout(() => {
      // Do not interrupt someone who is already typing or watching a video.
      if (document.activeElement?.matches("input, iframe")) return;
      box.current?.showModal();
      try { sessionStorage.setItem(KEY, "1"); } catch { /* private mode */ }
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const close = () => box.current.close();

  return (
    <dialog data-lenis-prevent className="welcome" ref={box} aria-labelledby="welcome-title" onClick={(e) => e.target === box.current && close()}>
      <div className="welcome-in">
        <div className="welcome-photo"><Brush /><img src="/images/ankita-cutout.webp" alt="" width="644" height="1150" /></div>
        <div className="welcome-copy">
          <h2 id="welcome-title">Open your ByteFX account</h2>
          <p>Start with Ankita’s link, then join the VIP group with your MT5 ID.</p>
          <a className="btn btn-main" href={bytefx} target="_blank" rel="noopener noreferrer" onClick={close}>Open ByteFX account</a>
          <button type="button" className="text-link" onClick={close}>See the website first</button>
          <small>Trading is risky. Only use money you can afford to lose.</small>
        </div>
        <button type="button" className="welcome-x" aria-label="Close" onClick={close}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg></button>
      </div>
    </dialog>
  );
}

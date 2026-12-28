"use client";
import { useActionState, useEffect, useState, startTransition } from "react";
import { checkVip, requestVip } from "@/app/actions";

const KEY = "gwa_vip_request";
const store = {
  get: () => { try { return localStorage.getItem(KEY); } catch { return null; } },
  set: (v) => { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch { /* private mode */ } },
};

const FIELDS = [
  { name: "name", label: "Your name", autoComplete: "name" },
  { name: "mt5", label: "ByteFX MT5 ID", inputMode: "numeric", placeholder: "Example: 1234567", autoComplete: "off" },
  { name: "telegram", label: "Telegram username", placeholder: "Example: @rahul_123", autoComplete: "off", autoCapitalize: "none" },
];

export default function VipForm({ chatLink, minDeposit }) {
  const [state, run, sending] = useActionState(requestVip, null);
  const [token, setToken] = useState(null);
  const [request, setRequest] = useState(null);
  const [note, setNote] = useState("");

  async function refresh(value) {
    setNote("Checking…");
    try {
      const found = await checkVip(value);
      setRequest(found);
      if (!found) { store.set(null); setToken(null); }
      setNote(found?.status === "pending" ? "Still waiting. Ankita has not checked it yet." : "");
    } catch {
      setNote("Could not check. Look at your internet connection and try again.");
    }
  }

  // Someone coming back in the same browser sees their request, not an empty form.
  useEffect(() => {
    const value = state?.token || store.get();
    if (!value) return;
    store.set(value);
    setToken(value);
    refresh(value).then(() => state?.token && setNote(""));
  }, [state]);

  // `action` covers a submit before JavaScript is ready; without it the browser would put the fields in the URL.
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => run(data));
  }

  if (token && !request) return <div className="vip-form"><p role="status">{note}</p><button className="btn" type="button" onClick={() => refresh(token)}>Check again</button></div>;

  if (request) {
    return (
      <div className="vip-form" role="status">
        {request.status === "approved" && <>
          <h3>You’re approved</h3>
          <p>MT5 ID {request.mt5} is checked. This link is only for you, so please don’t share it.</p>
          <a className="btn btn-main" href={request.invite} target="_blank" rel="noopener noreferrer">Join VIP group</a>
        </>}
        {request.status === "pending" && <>
          <h3>Request received</h3>
          <p>Ankita will check MT5 ID {request.mt5}. Come back to this page in the same browser, and your group link will appear here.</p>
          {note && <p>{note}</p>}
          <button className="btn" type="button" onClick={() => refresh(token)}>Check status</button>
        </>}
        {request.status === "rejected" && <>
          <h3>Not approved yet</h3>
          <p>Check that MT5 ID {request.mt5} was opened with Ankita’s link and has a deposit of {minDeposit} or more. Then send it again.</p>
          <button className="btn btn-main" type="button" onClick={() => { store.set(null); setToken(null); setRequest(null); }}>Send again</button>
        </>}
        <a className="text-link" href={chatLink} target="_blank" rel="noopener noreferrer">Message Ankita on Telegram</a>
      </div>
    );
  }

  return (
    <form action={run} className="vip-form" onSubmit={submit} noValidate>
      {FIELDS.map(({ name, label, ...input }) => {
        const bad = state?.field === name;
        return (
          <div key={name}>
            <label htmlFor={`vip-${name}`}>{label}</label>
            <input id={`vip-${name}`} name={name} {...input} defaultValue={state?.values?.[name]} aria-invalid={bad} aria-describedby={bad ? "vip-error" : undefined} />
            {bad && <p className="error" id="vip-error" role="alert">{state.error}</p>}
          </div>
        );
      })}
      {state?.error && !state.field && <p className="error" role="alert">{state.error}</p>}
      <button className="btn btn-main" type="submit" disabled={sending}>{sending ? "Sending…" : "Send for VIP check"}</button>
    </form>
  );
}

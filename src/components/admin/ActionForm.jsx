"use client";
import { startTransition, useActionState } from "react";

// Runs a server action without clearing the fields, and shows its answer under the form.
export default function ActionForm({ action, children, className = "" }) {
  const [state, run, pending] = useActionState(action, null);
  // `action` covers a submit before JavaScript is ready; without it the browser would put the fields in the URL.
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget, e.nativeEvent.submitter);
    startTransition(() => run(data));
  }
  return (
    <form action={run} onSubmit={submit} className={className}>
      <fieldset disabled={pending}>{children}</fieldset>
      {state && !pending && <p className={state.error ? "msg error" : "msg"} role="status">{state.error || state.ok}</p>}
    </form>
  );
}

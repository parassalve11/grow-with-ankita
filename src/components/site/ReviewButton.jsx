"use client";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { PencilLine, Star, X } from "lucide-react";
import { sendReview } from "@/app/actions";

const WORDS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

export default function ReviewButton({ className = "" }) {
  const box = useRef(null);
  const [state, run, sending] = useActionState(sendReview, null);
  const [stars, setStars] = useState(0);
  useEffect(() => () => window.__lenis?.start(), []);
  const show = () => { box.current.showModal(); window.__lenis?.stop(); };
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => run(data));
  }
  return (
    <>
      <button type="button" onClick={show} className={`btn gap-2.5 ${className}`}><PencilLine className="h-5 w-5" aria-hidden="true" /> Write a review</button>
      <dialog ref={box} aria-label="Write a review" data-lenis-prevent onClose={() => window.__lenis?.start()} onClick={(e) => e.target === box.current && box.current.close()} className="review m-auto w-[min(520px,calc(100%-32px))] rounded-3xl bg-white p-0 text-black backdrop:bg-black/60">
        <div className="relative p-6 sm:p-9">
          <button type="button" onClick={() => box.current.close()} aria-label="Close" className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-lg hover:bg-brand-50"><X className="h-6 w-6" /></button>
          {state?.sent ? (
            <div role="status" className="py-8 pr-10"><h3 className="text-2xl font-extrabold">Thank you for your review</h3><p className="mt-2 text-lg text-muted">Ankita will read it first. After that it will show on this page.</p></div>
          ) : (
            <form action={run} onSubmit={submit} noValidate className="grid gap-5">
              <h3 className="pr-12 text-2xl font-extrabold">How was your learning?</h3>
              <fieldset>
                <legend className="font-semibold">Your rating</legend>
                <div className="mt-1 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <label key={n} className="cursor-pointer rounded-lg p-1.5 has-focus-visible:outline-3 has-focus-visible:outline-black">
                      <input type="radio" name="rating" value={n} checked={stars === n} onChange={() => setStars(n)} className="sr-only" aria-label={`${n} out of 5, ${WORDS[n]}`} />
                      <Star className={`h-8 w-8 ${n <= stars ? "fill-sun-500 text-[#e0b400]" : "text-neutral-400"}`} aria-hidden="true" />
                    </label>
                  ))}
                  <span className="ml-2 text-base" aria-hidden="true">{WORDS[stars]}</span>
                </div>
              </fieldset>
              <label className="grid gap-1.5 font-semibold">Your name<input name="name" maxLength={60} autoComplete="name" defaultValue={state?.values?.name} className="review-input" /></label>
              <label className="grid gap-1.5 font-semibold">City (optional)<input name="place" maxLength={60} defaultValue={state?.values?.place} className="review-input" /></label>
              <label className="grid gap-1.5 font-semibold">Your review<textarea name="text" rows={4} maxLength={400} defaultValue={state?.values?.text} className="review-input" /></label>
              {state?.error && <p role="alert" className="font-medium text-(--error)">{state.error}</p>}
              <button className="btn btn-main" disabled={sending}>{sending ? "Sending…" : "Send review"}</button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}

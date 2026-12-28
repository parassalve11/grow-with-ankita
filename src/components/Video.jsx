"use client";
import { useState } from "react";

// Shows the thumbnail first; YouTube only loads after a click.
export default function Video({ id, title, playlist }) {
  const [playing, setPlaying] = useState(false);
  const src = playlist
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${playlist}&autoplay=1`
    : `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;

  return (
    <div className="video">
      {playing ? (
        <iframe src={src} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play: ${title}`}>
          <img src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`} alt="" width="1280" height="720" loading="lazy" />
          <svg className="play" viewBox="0 0 68 48" aria-hidden="true"><rect width="68" height="48" rx="12" fill="#000" /><path d="M27 14v20l18-10z" fill="#FFD60A" /></svg>
        </button>
      )}
    </div>
  );
}

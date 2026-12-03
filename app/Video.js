"use client";

// A video that goes back to its poster, stopped, when it finishes,
// and pauses any other video on the page when it starts playing.
export default function Video({ item }) {
  return (
    <video
      controls
      playsInline
      preload="none"
      poster={item.poster}
      aria-label={item.title}
      onPlay={(e) => {
        document.querySelectorAll("video").forEach((v) => { if (v !== e.currentTarget && !v.paused) v.pause(); });
      }}
      onEnded={(e) => {
        const v = e.currentTarget;
        v.pause();
        v.currentTime = 0;
        v.load();
      }}
    >
      <source src={item.src} type="video/mp4" />
    </video>
  );
}

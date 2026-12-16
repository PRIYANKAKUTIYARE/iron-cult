import { useCallback, useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------
   ✏️ EDIT THIS DATA. Posters live in public/images/tour/, videos in public/videos/.

   Each item needs: title, duration, poster, and EITHER
     src:      "/videos/your-file.mp4"                      (local MP4)
     embedUrl: "https://www.youtube.com/embed/VIDEO_ID"    (YouTube)
               "https://player.vimeo.com/video/VIDEO_ID"   (Vimeo)
   Delete `src` and use `embedUrl` instead to switch an item to an embed.
------------------------------------------------------------------- */
const FEATURED = {
  id: "full-tour",
  title: "Full Gym Tour",
  duration: "2:30",
  poster: "/images/tour/gym-tour.jpg",
  src: "/videos/gym-tour.mp4",
  // embedUrl: "https://www.youtube.com/embed/YOUR_VIDEO_ID",
};

const CLIPS = [
  {
    id: "strength-zone",
    title: "Strength Zone Tour",
    duration: "0:45",
    poster: "/images/tour/strength-zone.jpg",
    src: "/videos/strength-zone.mp4",
  },
  {
    id: "cardio-area",
    title: "Cardio Area",
    duration: "0:40",
    poster: "/images/tour/cardio-area.jpg",
    src: "/videos/cardio-area.mp4",
  },
  {
    id: "functional-training",
    title: "Functional Training",
    duration: "0:50",
    poster: "/images/tour/functional-training.jpg",
    src: "/videos/functional-training.mp4",
  },
  {
    id: "locker-rooms",
    title: "Locker Rooms",
    duration: "0:35",
    poster: "/images/tour/locker-rooms.jpg",
    src: "/videos/locker-rooms.mp4",
  },
];

// Adds autoplay to an embed URL (only used after the user clicks play)
const withAutoplay = (url) => `${url}${url.includes("?") ? "&" : "?"}autoplay=1&rel=0`;

function PlayIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
    </svg>
  );
}

/* Poster image with a gradient fallback if the file is missing */
function Poster({ src, className = "" }) {
  return (
    <>
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,#2a3036_0%,#111315_75%)]"
      />
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        onError={(e) => (e.currentTarget.style.display = "none")}
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out ${className}`}
      />
    </>
  );
}

/* ------------------------------ Modal ------------------------------ */
function VideoModal({ item, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    // Lock page scroll, restore on close
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      // Keep keyboard focus inside the dialog
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button, [href], video[controls], iframe, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm sm:p-8"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose(); // backdrop click
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="video-modal-title"
        className="w-full max-w-5xl"
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <h3
            id="video-modal-title"
            className="font-display text-2xl font-extrabold uppercase tracking-wide text-bone sm:text-3xl"
          >
            {item.title}
          </h3>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${item.title} video`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-steel text-bone transition-colors duration-300 hover:border-lime hover:text-lime"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
        </div>

        <div className="relative aspect-video overflow-hidden rounded-lg border border-steel bg-black">
          {item.embedUrl ? (
            <iframe
              src={withAutoplay(item.embedUrl)}
              title={item.title}
              className="absolute inset-0 h-full w-full border-0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <>
              <video
                src={item.src}
                poster={item.poster}
                controls
                autoPlay
                playsInline
                preload="metadata"
                onError={() => setFailed(true)}
                className="absolute inset-0 h-full w-full bg-black"
              />
              {failed && (
                <div className="absolute inset-0 flex items-center justify-center bg-charcoal p-6 text-center">
                  <p className="max-w-sm text-sm text-ash">
                    Video file not found. Add your MP4 at{" "}
                    <span className="text-lime">{item.src}</span> or use an{" "}
                    <span className="text-lime">embedUrl</span> in VideoTour.jsx.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Section ------------------------------ */
export default function VideoTour() {
  const [active, setActive] = useState(null);
  const triggerRef = useRef(null);

  const open = (item, e) => {
    triggerRef.current = e.currentTarget;
    setActive(item);
  };

  const close = useCallback(() => {
    setActive(null);
    triggerRef.current?.focus(); // return focus to the card that opened the modal
  }, []);

  return (
    <section id="tour" className="border-t border-steel bg-ink py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <div className="mb-12 max-w-2xl lg:mb-16">
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-lime sm:text-sm">
            <span className="h-px w-8 bg-lime sm:w-12" />
            Take a look inside.
          </p>
          <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-bone sm:text-6xl lg:text-7xl">
            Experience <span className="text-lime">Iron Cult.</span>
          </h2>
        </div>

        {/* Featured video */}
        <button
          type="button"
          onClick={(e) => open(FEATURED, e)}
          aria-label={`Play video: ${FEATURED.title}, ${FEATURED.duration}`}
          className="group relative block aspect-video w-full overflow-hidden rounded-lg border border-steel bg-charcoal text-left transition-colors duration-300 hover:border-lime/60"
        >
          <Poster src={FEATURED.poster} className="group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/20" />

          {/* Centered play button */}
          <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lime pl-1 text-ink shadow-[0_0_40px_-6px_rgba(198,241,53,0.6)] transition-transform duration-300 group-hover:scale-110 sm:h-24 sm:w-24">
            <PlayIcon size={32} />
          </span>

          {/* Title + duration */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-lime">
                Featured
              </span>
              <h3 className="mt-1 font-display text-3xl font-extrabold uppercase leading-tight tracking-wide text-bone sm:text-5xl">
                {FEATURED.title}
              </h3>
            </div>
            <span className="shrink-0 rounded bg-ink/80 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-bone backdrop-blur-sm">
              {FEATURED.duration}
            </span>
          </div>
        </button>

        {/* Clip cards */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CLIPS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={(e) => open(c, e)}
              aria-label={`Play video: ${c.title}, ${c.duration}`}
              className="group overflow-hidden rounded-lg border border-steel bg-charcoal text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-lime/60 hover:shadow-[0_18px_40px_-18px_rgba(198,241,53,0.35)]"
            >
              <div className="relative aspect-video overflow-hidden bg-ink">
                <Poster src={c.poster} className="group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />

                <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-lime pl-0.5 text-ink transition-transform duration-300 group-hover:scale-110">
                  <PlayIcon size={16} />
                </span>

                <span className="absolute bottom-3 right-3 rounded bg-ink/80 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.15em] text-bone backdrop-blur-sm">
                  {c.duration}
                </span>
              </div>

              <div className="relative p-5">
                <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-lime transition-transform duration-500 group-hover:scale-x-100" />
                <h3 className="font-display text-xl font-extrabold uppercase leading-tight tracking-wide text-bone">
                  {c.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && <VideoModal item={active} onClose={close} />}
    </section>
  );
}
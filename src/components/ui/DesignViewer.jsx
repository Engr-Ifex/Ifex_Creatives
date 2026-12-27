import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const controlClass = `
  flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full
  border border-white/15 bg-white/10 text-white transition hover:text-[#5CBF0D]
  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5CBF0D]
`;

/** Full-screen viewer. The native dialog handles focus and the Escape key. */
const DesignViewer = ({ design, onClose }) => {
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(0);
  const count = design.images.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    const root = document.documentElement;
    if (!dialog.open) dialog.showModal();
    root.style.overflow = "hidden";

    return () => {
      root.style.overflow = "";
    };
  }, []);

  // Fetch the neighbouring images early so Next and Previous feel instant.
  useEffect(() => {
    [index + 1, index - 1].forEach((next) => {
      new Image().src = design.images[(next + count) % count];
    });
  }, [design, index, count]);

  const move = (step) => setIndex((current) => (current + step + count) % count);

  const handleKeyDown = (event) => {
    if (count < 2) return;
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={design.title}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-black text-white"
    >
      <div className="flex h-full flex-col gap-4 p-4 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold sm:text-lg">{design.title}</h3>
            <p className="text-xs text-white/65 sm:text-sm">{design.description}</p>
          </div>

          <button
            type="button"
            aria-label="Close"
            onClick={() => dialogRef.current.close()}
            className={controlClass}
          >
            <X size={18} />
          </button>
        </div>

        {/* Tall boards scroll at a readable width instead of shrinking to fit; wide ones get more room. */}
        <div
          key={index}
          onClick={(event) => {
            if (event.target === event.currentTarget) dialogRef.current.close();
          }}
          className="flex min-h-0 flex-1 overflow-y-auto"
        >
          <img
            src={design.images[index]}
            alt={`${design.title}, image ${index + 1} of ${count}`}
            onLoad={(event) => {
              const { naturalWidth, naturalHeight, style } = event.currentTarget;
              if (naturalHeight > naturalWidth * 2) style.maxHeight = "none";
              if (naturalWidth > naturalHeight * 1.6) style.maxWidth = "min(100%, 72rem)";
            }}
            className="m-auto max-h-full w-auto max-w-full rounded-xl object-contain sm:max-w-3xl"
          />
        </div>

        {count > 1 && (
          <div className="flex items-center justify-center gap-5">
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => move(-1)}
              className={controlClass}
            >
              <ChevronLeft size={18} />
            </button>
            <span aria-live="polite" className="text-sm tabular-nums text-white/70">
              {index + 1} / {count}
            </span>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => move(1)}
              className={controlClass}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
};

export default DesignViewer;

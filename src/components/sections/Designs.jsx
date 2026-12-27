import React, { useLayoutEffect, useRef, useState } from "react";
import { designCategories, designsData } from "../../data/designs";
import DesignViewer from "../ui/DesignViewer";
import Button from "../ui/Button";
import FadeInSection from "../ui/FadeInSection";

/* With "featured" folders, those come first and the rest wait behind "See More". */
const Designs = ({ featured }) => {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);

  const [showAll, setShowAll] = useState(!featured);
  const firstExtraRef = useRef(null);

  const designs = featured
    ? [
        ...featured.map((folder) => designsData.find((design) => design.folder === folder)),
        ...designsData.filter((design) => !featured.includes(design.folder)),
      ]
    : designsData;

  const collapsed = category === "All" && !showAll;

  const visibleDesigns = collapsed
    ? designs.slice(0, featured.length)
    : designs.filter((design) => category === "All" || design.category === category);

  // The button disappears after a click, so move keyboard focus to the first new design.
  useLayoutEffect(() => {
    if (featured && showAll) firstExtraRef.current?.focus({ preventScroll: true });
  }, [featured, showAll]);

  return (
    <section
      id="designs"
      className="px-6 py-24 lg:px-12 text-white light:text-black"
    >
      <div className="mx-auto max-w-5xl">
        <FadeInSection>
          <div className="mb-10 text-center">
            <div
              className="
                mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs backdrop-blur-xl
                border border-white/10 bg-white/5 text-white/70

                light:border-black/10 light:bg-black/[0.04] light:text-black/70
              "
            >
              <span className="h-2 w-2 rounded-full bg-[#5CBF0D]" />
              Brand Design
            </div>

            <h2 className="text-3xl font-semibold sm:text-4xl">
              Selected Designs
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm text-white/60 light:text-black/60">
              Logos, packaging, flyers and social media graphics.
            </p>
          </div>
        </FadeInSection>

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {designCategories.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              className={`
                cursor-pointer rounded-full border px-4 py-2.5 text-xs font-medium transition sm:text-sm
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5CBF0D]

                ${
                  category === name
                    ? "border-[#5CBF0D] bg-[#5CBF0D] text-black"
                    : `border-white/10 bg-white/5 text-white/70 hover:border-[#5CBF0D]/50 hover:text-white
                       light:border-black/10 light:bg-black/[0.04] light:text-black/70 light:hover:text-black`
                }
              `}
            >
              {name}
            </button>
          ))}
        </div>

        <div className={`grid grid-cols-2 gap-4 sm:gap-6 ${featured ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {visibleDesigns.map((design, index) => (
            <button
              key={design.title}
              ref={index === featured?.length ? firstExtraRef : undefined}
              type="button"
              onClick={() => setSelected(design)}
              className="
                group flex cursor-pointer flex-col justify-start rounded-3xl text-left
                focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5CBF0D]
              "
            >
              <div
                className="
                  relative aspect-square w-full overflow-hidden rounded-3xl border border-white/10 bg-white
                  light:border-black/10
                "
              >
                <img
                  src={design.cover}
                  alt={`${design.title}: ${design.description}`}
                  loading="lazy"
                  decoding="async"
                  width="560"
                  height="560"
                  className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
                />

                {design.images.length > 1 && (
                  <span className="absolute bottom-3 right-3 rounded-full bg-black/75 px-3 py-1 text-xs font-medium text-white">
                    {design.images.length} images
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-sm font-semibold transition group-hover:text-[#5CBF0D] sm:text-base">
                {design.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-white/60 light:text-black/60">
                {design.description}
              </p>
            </button>
          ))}
        </div>

        {collapsed && (
          <div className="mt-12 flex justify-center">
            <Button variant="secondary" onClick={() => setShowAll(true)}>
              See More ({designs.length - featured.length})
            </Button>
          </div>
        )}
      </div>

      {selected && (
        <DesignViewer design={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
};

export default Designs;

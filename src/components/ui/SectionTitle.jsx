import React from "react";
import FadeInSection from "./FadeInSection";

const SectionTitle = ({ badge, title, text }) => {
  return (
    <FadeInSection>
      <div className="mb-12 text-center">
        <div
          className="
            mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs backdrop-blur-xl
            border border-white/10 bg-white/5 text-white/70

            light:border-black/10 light:bg-black/[0.04] light:text-black/70
          "
        >
          <span className="h-2 w-2 rounded-full bg-[#5CBF0D]" />
          {badge}
        </div>

        <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm text-white/60 light:text-black/60">
          {text}
        </p>
      </div>
    </FadeInSection>
  );
};

export default SectionTitle;

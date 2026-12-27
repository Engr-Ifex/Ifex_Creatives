import React from "react";
import FadeInSection from "../ui/FadeInSection";
import SectionTitle from "../ui/SectionTitle";
import { processSteps } from "../../data/services";

const Process = () => {
  return (
    <section
      id="process"
      className="px-6 py-24 lg:px-12 text-white light:text-black"
    >
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          badge="How I Work"
          title="From Brief to Final Files"
          text="Four steps, so you know what happens next."
        />

        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li key={step.title}>
              <FadeInSection>
                <div className="border-t border-white/15 pt-6 light:border-black/15">
                  <span className="text-3xl font-semibold text-[#5CBF0D] [font-family:'Space_Grotesk',sans-serif]">
                    {index + 1}
                  </span>
                  <h3 className="mt-3 text-base font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60 light:text-black/60">
                    {step.description}
                  </p>
                </div>
              </FadeInSection>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Process;

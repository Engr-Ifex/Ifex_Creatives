import React from "react";
import Button from "../ui/Button";
import FadeInSection from "../ui/FadeInSection";
import SectionTitle from "../ui/SectionTitle";

const Resume = () => {
  return (
    <section
      id="cv"
      className="px-6 py-24 lg:px-12 text-white light:text-black"
    >
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          badge="CV and GitHub"
          title="Hiring a Developer?"
          text="Read my CV for my experience and education, or look through my code on GitHub."
        />

        <FadeInSection>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/RESUME.pdf" target="_blank" rel="noopener noreferrer" icon>
              View My CV
            </Button>
            <Button
              href="https://github.com/Engr-Ifex"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              See My GitHub
            </Button>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default Resume;

import React from "react";
import FadeInSection from "../ui/FadeInSection";
import { skillsData } from "../../data/skills";

/* Also used for the design services, which have the same card layout. */
const Skills = ({
  id = "skills",
  badge = "Skills",
  title = "What I Bring to the Table",
  text = "A combination of development, design, and performance-focused thinking to build premium digital products.",
  items = skillsData,
  gridClassName = "sm:grid-cols-2 lg:grid-cols-3",
  cardClassName = "lg:h-full lg:min-h-[250px]",
}) => {
  return (
    <section
      id={id}
      className="
        relative px-6 py-24 lg:px-12
        text-white light:text-black
      "
    >
      {/* Top glow */}
      {/* <div
        className="
          absolute top-0 left-1/2 h-64 w-[500px] -translate-x-1/2 rounded-full
          bg-[#5CBF0D]/10 blur-[120px]
          light:bg-[#5CBF0D]/20
        "
      /> */}

      <div className="relative mx-auto max-w-5xl">
        {/* Heading */}
        <FadeInSection>
          <div className="mb-16 text-center">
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

            <h2 className="text-3xl font-semibold sm:text-4xl lg:text-[34px]">
              {title}
            </h2>

            <p
              className="
                mx-auto mt-4 max-w-2xl text-sm sm:text-base
                text-white/60 light:text-black/60
              "
            >
              {text}
            </p>
          </div>
        </FadeInSection>

        {/* Grid */}
        <div className={`grid gap-6 ${gridClassName}`}>
          {items.map((category, index) => {
            const Icon = category.icon;

            return (
              <FadeInSection key={index}>
                <div
                  className={`
                    group ${cardClassName} cursor-pointer rounded-2xl p-6
                    transition-all duration-300 ease-out

                    border border-white/10 bg-[#0a0a0a]
                    hover:-translate-y-1 hover:border-[#5CBF0D]/30
                    hover:shadow-[0_0_25px_rgba(92,191,13,0.12)]

                    light:bg-white light:border-black/10
                    light:hover:border-[#5CBF0D]/40
                    light:hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)]
                  `}
                >
                  {/* Header */}
                  <div className="mb-4 flex items-center gap-3">
                    <div
                      className="
                        flex h-10 w-10 items-center justify-center rounded-xl
                        bg-[#5CBF0D]/10 text-[#5CBF0D]
                        light:bg-[#5CBF0D]/15
                      "
                    >
                      <Icon size={18} />
                    </div>

                    <h3 className="text-base font-semibold">
                      {category.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mb-4 text-sm text-white/60 light:text-black/60">
                    {category.description}
                  </p>

                  {/* Skills pills */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => {
                      const SkillIcon = skill.icon;

                      return (
                        <span
                          key={i}
                          className="
                            flex items-center gap-2 px-3 py-1 text-xs rounded
                            backdrop-blur-md transition-all duration-300

                            border border-white/10 bg-black/40 text-white/70
                            hover:border-[#5CBF0D]/30 hover:text-[#5CBF0D]

                            light:bg-black/[0.04] light:border-black/10 light:text-black/70
                            light:hover:bg-[#5CBF0D]/10 light:hover:text-[#5CBF0D]
                          "
                        >
                          {SkillIcon && <SkillIcon size={12} />}
                          {skill.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </FadeInSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
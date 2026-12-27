import React from "react";
import Hero from "../components/sections/Hero";
import Projects from "../components/sections/Projects";
import Skills from "../components/sections/Skills";
import Resume from "../components/sections/Resume";
import Contact from "../components/sections/Contacts";
import Button from "../components/ui/Button";
import CrossLink from "../components/ui/CrossLink";
import { whatsappLink } from "../data/contact";
import { pages } from "../data/pages";
import { developmentSkills } from "../data/skills";
import { usePageSetup } from "../hooks/usePageSetup";

const WebPage = () => {
  usePageSetup(pages.web);

  return (
    <>
      <Hero
        badge="Web Development"
        lead="I Build"
        highlight="Websites and Web Apps"
        rest="From Front End to Back End"
        text="I’m Ife, a full-stack developer working with React, Node.js, Express and MongoDB. I’m available for freelance projects and open to full-time roles."
        strongHighlight
      >
        <Button href="#projects" icon>
          View My Projects
        </Button>
        <Button href="/RESUME.pdf" target="_blank" rel="noopener noreferrer" variant="secondary">
          View My CV
        </Button>
      </Hero>

      <Projects />

      <Skills
        text="The tools I use to build websites and web apps."
        items={developmentSkills}
      />

      <Resume />

      <Contact whatsapp={whatsappLink("Hi Ife, I’d like to talk about a web project.")} />

      <CrossLink text="I also design brands." to="/design">
        See my design work
      </CrossLink>
    </>
  );
};

export default WebPage;

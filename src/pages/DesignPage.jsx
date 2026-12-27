import React from "react";
import Hero from "../components/sections/Hero";
import Designs from "../components/sections/Designs";
import Skills from "../components/sections/Skills";
import Process from "../components/sections/Process";
import Contact from "../components/sections/Contacts";
import Button from "../components/ui/Button";
import CrossLink from "../components/ui/CrossLink";
import { whatsappLink } from "../data/contact";
import { featuredFolders } from "../data/designs";
import { pages } from "../data/pages";
import { servicesData } from "../data/services";
import { usePageSetup } from "../hooks/usePageSetup";

const whatsapp = whatsappLink("Hi Ife, I’d like to talk about a design project.");

const DesignPage = () => {
  usePageSetup(pages.design);

  return (
    <>
      <Hero
        badge="Brand Designer"
        lead="I Design"
        highlight="Brand Visuals"
        rest="That Make Your Business Stand Out"
        text="I’m Ife, a brand designer. I create logos, packaging, flyers and social media graphics for businesses, churches and events."
        strongHighlight
      >
        <Button href="#designs" icon>
          View My Designs
        </Button>
        <Button href={whatsapp} target="_blank" rel="noopener noreferrer" variant="secondary">
          Chat on WhatsApp
        </Button>
      </Hero>

      <Designs featured={featuredFolders} />

      <Skills
        id="services"
        badge="Services"
        title="What I Can Design for You"
        text="Pick one service or combine a few."
        items={servicesData}
        gridClassName="sm:grid-cols-2"
        cardClassName=""
      />

      <Process />

      <Contact
        text="I’m available for freelance design projects. Message me on WhatsApp or send the form, and tell me what you need."
        whatsapp={whatsapp}
        showGithub={false}
      />

      <CrossLink text="I also build websites." to="/web">
        See my web work
      </CrossLink>
    </>
  );
};

export default DesignPage;

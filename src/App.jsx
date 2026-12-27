import React from "react";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Designs from "./components/sections/Designs";
import Contact from "./components/sections/Contacts";
import { pages } from "./data/pages";
import { usePageSetup } from "./hooks/usePageSetup";

const App = () => {
  usePageSetup(pages.home);

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects/>
      <Designs />
      <Contact/>
    </>
  );
};

export default App;

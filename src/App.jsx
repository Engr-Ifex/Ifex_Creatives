import React, { useEffect } from "react";
import { useLoader } from "./hooks/useLoader";
import Loader from "./components/ui/Loader";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Designs from "./components/sections/Designs";
import Contact from "./components/sections/Contacts";
import Footer from "./components/layout/Footer";

const App = () => {
  const { loading } = useLoader();

  // The browser looks for the section in links like /#contact before React has
  // drawn the page, so go there once the sections exist.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      {loading && <Loader />}
      <Hero />
      <About />
      <Skills />
      <Projects/>
      <Designs />
      <Contact/>
      <Footer/>
    </>
  );
};

export default App;

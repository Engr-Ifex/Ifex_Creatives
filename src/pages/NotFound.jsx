import React from "react";
import { Link } from "react-router-dom";
import greenlogo from "../assets/images/greenlogo.png";

const NotFound = () => {
  return (
    <main
      className="
        flex min-h-screen flex-col items-center justify-center px-6 text-center
        bg-black text-white light:bg-white light:text-black
      "
    >
      <img src={greenlogo} alt="Ifex Creatives" className="h-8 w-auto" />

      <h1 className="mt-10 text-3xl font-semibold sm:text-4xl">Page not found</h1>

      <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65 sm:text-base light:text-black/65">
        This page doesn’t exist or has moved. You can find all my work on the home page.
      </p>

      <Link
        to="/"
        className="
          mt-8 rounded-full bg-[#5CBF0D] px-6 py-3 text-sm font-medium text-black
          transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(92,191,13,0.35)]
          focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5CBF0D]
        "
      >
        Go to Home Page
      </Link>
    </main>
  );
};

export default NotFound;

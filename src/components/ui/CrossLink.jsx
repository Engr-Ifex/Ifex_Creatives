import React from "react";
import { Link } from "react-router-dom";

/** The last line of a page, pointing to the other side of my work. */
const CrossLink = ({ text, to, children }) => {
  return (
    <p className="px-6 text-center text-sm text-white/65 sm:text-base light:text-black/65">
      {text}{" "}
      <Link
        to={to}
        className="
          font-medium text-white underline decoration-[#5CBF0D] decoration-2 underline-offset-4
          transition hover:text-[#5CBF0D] light:text-black
          focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5CBF0D]
        "
      >
        {children}
      </Link>
    </p>
  );
};

export default CrossLink;

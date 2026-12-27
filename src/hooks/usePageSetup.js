import { useLayoutEffect, useState } from "react";
import { useNavigationType } from "react-router-dom";

/** Sets the page's title and description, and where the page starts. */
export const usePageSetup = ({ title, description }) => {
  // "PUSH" means the visitor clicked a link on this site. "POP" means they opened
  // the page directly, refreshed it, or used Back or Forward.
  const navigationType = useNavigationType();
  const [arrivedBy] = useState(navigationType);

  useLayoutEffect(() => {
    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
  }, [title, description]);

  useLayoutEffect(() => {
    // The browser looks for the section in links like /#contact before React has
    // drawn the page, so go there once the sections exist.
    const id = window.location.hash.slice(1);

    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    else if (arrivedBy !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
  }, [arrivedBy]);
};

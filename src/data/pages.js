/*
 * The title and description of each page, used in the browser tab and when a
 * link is shared. vite.config.js writes them into a separate HTML file per page,
 * because WhatsApp and LinkedIn read the HTML without running JavaScript.
 */
export const siteUrl = "https://ifex-creatives.vercel.app";

export const pages = {
  home: {
    path: "/",
    title: "Ifex Creatives | Websites and Brand Design",
    description:
      "I’m Ife, a full-stack developer and brand designer. See my web projects and brand design work.",
  },
  design: {
    path: "/design",
    title: "Brand Design by Ife | Ifex Creatives",
    description:
      "Logos, brand identity, packaging, flyers and social media graphics. See my designs and message me on WhatsApp.",
  },
  web: {
    path: "/web",
    title: "Full-Stack Web Developer | Ifex Creatives",
    description:
      "Websites and web apps built with React, Node.js and MongoDB. See my projects, skills, CV and GitHub.",
  },
};

/*
 * The title and description of each page, used in the browser tab and when a
 * link is shared. vite.config.js writes them into a separate HTML file per page,
 * because WhatsApp and LinkedIn read the HTML without running JavaScript.
 *
 * image is the picture shown with a shared link: 1200x630, in public/share. They
 * are JPG, not WebP, because not every app can show a WebP preview.
 */
export const siteUrl = "https://ifex-creatives.vercel.app";

export const pages = {
  home: {
    path: "/",
    image: "/share/home.jpg",
    imageAlt: "Ifex Creatives: websites and brand design",
    title: "Ifex Creatives | Websites and Brand Design",
    description:
      "I’m Ife, a full-stack developer and brand designer. See my web projects and brand design work.",
  },
  design: {
    path: "/design",
    image: "/share/design.jpg",
    imageAlt: "Ifex Creatives: brand design",
    title: "Brand Design by Ife | Ifex Creatives",
    description:
      "Logos, brand identity, packaging, flyers and social media graphics. See my designs and message me on WhatsApp.",
  },
  web: {
    path: "/web",
    image: "/share/web.jpg",
    imageAlt: "Ifex Creatives: full-stack web developer",
    title: "Full-Stack Web Developer | Ifex Creatives",
    description:
      "Websites and web apps built with React, Node.js and MongoDB. See my projects, skills, CV and GitHub.",
  },
};

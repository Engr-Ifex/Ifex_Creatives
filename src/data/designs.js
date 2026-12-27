/*
 * Every image inside src/assets/images/designs/<folder> is picked up by itself,
 * in file-name order. 01 is the cover; the rest show in the full-screen viewer.
 *
 * To add images to a brand: drop them in its folder (11.webp, 12.webp, ...).
 * To add a brand: create a folder, then add an entry below.
 */
const files = import.meta.glob("../assets/images/designs/*/*.{webp,png,jpg,jpeg}", {
  eager: true,
  import: "default",
});

const imagesIn = (folder) =>
  Object.keys(files)
    .filter((path) => path.includes(`/designs/${folder}/`))
    .sort()
    .map((path) => files[path]);

export const designCategories = ["All", "Brand Identity", "Packaging", "Flyers & Social"];

export const designsData = [
  {
    title: "Adeblox Recycling",
    category: "Brand Identity",
    description: "Logo, colours, typography and branded items",
    folder: "adeblox",
  },
  {
    title: "The Variety Place",
    category: "Brand Identity",
    description: "Logo and pre-order flyer",
    folder: "variety",
  },
  {
    title: "Lumera",
    category: "Brand Identity",
    description: "Brand look carried across a social series",
    folder: "lumera",
  },
  {
    title: "Velvet Crust",
    category: "Packaging",
    description: "Bakery logo, boxes and wrapping paper",
    folder: "velvet",
  },
  {
    title: "PureValue International",
    category: "Flyers & Social",
    description: "Travel and study visa campaign",
    folder: "purevalue",
  },
  {
    title: "Luna Luxe",
    category: "Packaging",
    description: "Jewellery logo and boxes",
    folder: "luna",
  },
  {
    title: "Ifex Creatives",
    category: "Flyers & Social",
    description: "Social posts for developers and brands",
    folder: "ifex",
  },
  {
    title: "Creamora",
    category: "Packaging",
    description: "Skincare logo, labels and social posts",
    folder: "creamora",
  },
  {
    title: "Warning Bell Mattress",
    category: "Flyers & Social",
    description: "Product flyer in two colourways",
    folder: "warningbell",
  },
  {
    title: "Miss V’s Home Management",
    category: "Flyers & Social",
    description: "Service flyer",
    folder: "missv",
  },
  {
    title: "Lumière Couture",
    category: "Brand Identity",
    description: "Logo and storefront signs",
    folder: "lumiere",
  },
  {
    title: "Sea Scape Travels",
    category: "Flyers & Social",
    description: "Tour packages and holiday greetings",
    folder: "seascape",
  },
].map((design) => ({ ...design, images: imagesIn(design.folder) }));

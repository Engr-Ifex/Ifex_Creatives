/*
 * Every image inside src/assets/images/designs/<folder> is picked up by itself,
 * in file-name order. cover.webp is the small square shown on the page; without
 * one, the first image is used.
 *
 * To add images to a brand: drop them in its folder (11.webp, 12.webp, ...).
 * Save them as WebP, about 1000px wide, so the page stays fast.
 * To add a brand: create a folder, then add an entry below.
 */
const files = import.meta.glob("../assets/images/designs/*/*.{webp,png,jpg,jpeg}", {
  eager: true,
  import: "default",
});

const imagesIn = (folder) =>
  Object.keys(files)
    .filter((path) => path.includes(`/designs/${folder}/`) && !path.includes("/cover."))
    .sort()
    .map((path) => files[path]);

export const designCategories = ["All", "Brand Identity", "Packaging", "Flyers & Social", "Events", "Thumbnails"];

/* The collections shown first on /design, in this order. The rest are behind "See more". */
export const featuredFolders = [
  "adeblox",
  "brivon",
  "lumera",
  "pureharvest",
  "velvet",
  "luna",
  "creamora",
  "sunset",
];

export const designsData = [
  {
    title: "Adeblox Recycling",
    category: "Brand Identity",
    description: "Logo, colours, typography and branded items",
    folder: "adeblox",
  },
  {
    title: "Brivon Coffee",
    category: "Brand Identity",
    description: "Brand book, packaging and social posts",
    folder: "brivon",
  },
  {
    title: "Lumera",
    category: "Brand Identity",
    description: "Brand book, branded items and social posts",
    folder: "lumera",
  },
  {
    title: "The Variety Place",
    category: "Brand Identity",
    description: "Logo and pre-order flyer",
    folder: "variety",
  },
  {
    title: "PureHarvest Co.",
    category: "Brand Identity",
    description: "Farm produce logo and tote bags",
    folder: "pureharvest",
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
  {
    title: "Sunset Digital Studios",
    category: "Flyers & Social",
    description: "Monthly and holiday social posts",
    folder: "sunset",
  },
  {
    title: "Church Programs",
    category: "Events",
    description: "Flyers for services, crusades and outreach",
    folder: "church",
  },
  {
    title: "Birthday Designs",
    category: "Events",
    description: "Photo composites and tributes",
    folder: "birthdays",
  },
  {
    title: "NAPES Elections",
    category: "Events",
    description: "Student election notices and campaign flyers",
    folder: "elections",
  },
  {
    title: "Student Design Challenge",
    category: "Events",
    description: "Solar energy competition flyers",
    folder: "solarchallenge",
  },
  {
    title: "YouTube Thumbnails",
    category: "Thumbnails",
    description: "Sermon video covers",
    folder: "thumbnails",
  },
].map((design) => {
  const images = imagesIn(design.folder);
  const cover = files[`../assets/images/designs/${design.folder}/cover.webp`] ?? images[0];

  return { ...design, images, cover };
});

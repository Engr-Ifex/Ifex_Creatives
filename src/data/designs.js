import adebloxTote from "../assets/images/designs/adeblox-tote.webp";
import adebloxBrand from "../assets/images/designs/adeblox-brand.webp";
import varietyLogo from "../assets/images/designs/variety-logo.webp";
import varietyFlyer from "../assets/images/designs/variety-flyer.webp";
import lumeraTogether from "../assets/images/designs/lumera-together.webp";
import lumeraOwl from "../assets/images/designs/lumera-owl.webp";
import lumeraMothers from "../assets/images/designs/lumera-mothers.webp";
import velvetCrust from "../assets/images/designs/velvet-crust.webp";
import lunaLuxe from "../assets/images/designs/luna-luxe.webp";
import creamora from "../assets/images/designs/creamora.webp";
import lumiere from "../assets/images/designs/lumiere.webp";
import purevalueExplore from "../assets/images/designs/purevalue-explore.webp";
import purevalueStudy from "../assets/images/designs/purevalue-study.webp";
import purevalueSchengen from "../assets/images/designs/purevalue-schengen.webp";
import warningBell from "../assets/images/designs/warning-bell.webp";
import missv from "../assets/images/designs/missv.webp";
import seascape from "../assets/images/designs/seascape.webp";
import ifexApis from "../assets/images/designs/ifex-apis.webp";
import ifexEvolves from "../assets/images/designs/ifex-evolves.webp";
import ifexChoice from "../assets/images/designs/ifex-choice.webp";

export const designCategories = ["All", "Brand Identity", "Packaging", "Flyers & Social"];

/*
 * To add a design: put the image in src/assets/images/designs, import it above,
 * and add an entry here. The first image is the cover; the rest show in the viewer.
 */
export const designsData = [
  {
    title: "Adeblox Recycling",
    category: "Brand Identity",
    description: "Logo, colours, typography and branded items",
    images: [adebloxTote, adebloxBrand],
  },
  {
    title: "The Variety Place",
    category: "Brand Identity",
    description: "Logo and pre-order flyer",
    images: [varietyLogo, varietyFlyer],
  },
  {
    title: "Lumera",
    category: "Brand Identity",
    description: "Brand look carried across a social series",
    images: [lumeraTogether, lumeraOwl, lumeraMothers],
  },
  {
    title: "Velvet Crust",
    category: "Packaging",
    description: "Bakery box design",
    images: [velvetCrust],
  },
  {
    title: "PureValue International",
    category: "Flyers & Social",
    description: "Travel and study visa campaign",
    images: [purevalueExplore, purevalueStudy, purevalueSchengen],
  },
  {
    title: "Luna Luxe",
    category: "Packaging",
    description: "Jewellery box design",
    images: [lunaLuxe],
  },
  {
    title: "Ifex Creatives",
    category: "Flyers & Social",
    description: "Social posts for developers",
    images: [ifexApis, ifexEvolves, ifexChoice],
  },
  {
    title: "Creamora",
    category: "Packaging",
    description: "Body lotion label and logo",
    images: [creamora],
  },
  {
    title: "Warning Bell Mattress",
    category: "Flyers & Social",
    description: "Product flyer",
    images: [warningBell],
  },
  {
    title: "Miss V’s Home Management",
    category: "Flyers & Social",
    description: "Service flyer",
    images: [missv],
  },
  {
    title: "Lumière Couture",
    category: "Brand Identity",
    description: "Logo and storefront sign",
    images: [lumiere],
  },
  {
    title: "Sea Scape Travels",
    category: "Flyers & Social",
    description: "Tour package flyer",
    images: [seascape],
  },
];

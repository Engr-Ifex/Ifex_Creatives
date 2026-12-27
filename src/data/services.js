import { BadgeCheck, Package, Megaphone, CalendarDays } from "lucide-react";

export const servicesData = [
  {
    title: "Logo and Brand Identity",
    icon: BadgeCheck,
    description: "A logo and a consistent look for your business.",
    skills: [
      { name: "Logo" },
      { name: "Colours" },
      { name: "Typography" },
      { name: "Branded items" },
    ],
  },
  {
    title: "Packaging Design",
    icon: Package,
    description: "Packaging that carries your brand onto your product.",
    skills: [{ name: "Boxes" }, { name: "Labels" }, { name: "Wrapping paper" }],
  },
  {
    title: "Flyers and Social Media",
    icon: Megaphone,
    description: "Graphics to promote your products, services and offers.",
    skills: [{ name: "Flyers" }, { name: "Campaigns" }, { name: "Social posts" }],
  },
  {
    title: "Events and Thumbnails",
    icon: CalendarDays,
    description: "Designs for programs, celebrations and videos.",
    skills: [
      { name: "Church programs" },
      { name: "Birthdays" },
      { name: "YouTube thumbnails" },
    ],
  },
];

export const processSteps = [
  {
    title: "Brief",
    description: "You tell me what you need.",
  },
  {
    title: "Price and deposit",
    description: "We agree the price and you pay a deposit.",
  },
  {
    title: "Design and feedback",
    description: "I design, you give feedback, and I make changes.",
  },
  {
    title: "Final files",
    description: "You pay the balance and get the final files.",
  },
];

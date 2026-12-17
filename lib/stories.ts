import { guides } from "./guides";
import { womenGuides } from "./women-guides";

export const stories = [
  ...guides.map((g) => ({ ...g, path: "/guias/" + g.slug })),
  ...womenGuides.map((g) => ({ ...g, path: "/mujeres/" + g.slug })),
];

export const sections = [
  { title: "Entre dos", id: "entre" },
  { title: "Con ganas", id: "ganas" },
].map((section) => ({
  ...section,
  entries: stories.filter((g) => g.kicker === section.title),
}));

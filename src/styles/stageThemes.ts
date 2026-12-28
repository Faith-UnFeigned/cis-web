export interface StageOrb {
  rgb: string;
  alpha: number;
  /** Start and end of the drift, as fractions of the stage. */
  x: [number, number];
  y: [number, number];
  scale: number;
}

export interface StageTheme {
  id: "pine" | "slate" | "black";
  name: string;
  title: string;
  description: string;
  base: string;
  /** Choruses, and the active verse dot. */
  accent: string;
  /** Dot art around the hymn of the day card. */
  dots: { dark: string; light: string };
  glow: string;
  edge: string;
  /** Darkening over the orbs, from top to bottom: [position, opacity]. */
  scrim: [number, number][];
  orbs: StageOrb[];
  /** Background of the preview in the theme picker. */
  preview: string;
}

/**
 * Backgrounds for the hymn of the day card and the Present view, and for
 * nothing else. The rest of the app is black, white and grey.
 */
export const STAGE_THEMES: StageTheme[] = [
  {
    id: "pine",
    name: "Pine",
    title: "Sacred Pine & Bronze",
    description: "Downtoned evergreen with warm bronze tint.",
    base: "#040906",
    accent: "#FFEFB3",
    dots: { dark: "#E3C97A", light: "#9B7320" },
    glow: "rgba(155, 115, 32, 0.34)",
    edge: "rgba(255, 239, 179, 0.24)",
    scrim: [[0, 0.36], [0.3, 0], [0.75, 0.6], [1, 0.88]],
    orbs: [
      { rgb: "155, 115, 32", alpha: 0.3, x: [0.17, 0.22], y: [0.18, 0.24], scale: 0.55 },
      { rgb: "16, 52, 30", alpha: 0.65, x: [0.47, 0.53], y: [0.33, 0.28], scale: 0.65 },
      { rgb: "135, 105, 40", alpha: 0.22, x: [0.77, 0.83], y: [0.25, 0.19], scale: 0.5 },
      { rgb: "10, 38, 22", alpha: 0.55, x: [0.53, 0.47], y: [0.62, 0.68], scale: 0.68 },
    ],
    preview: "linear-gradient(150deg, #8F6B1E, #12341F 56%, #040906)",
  },
  {
    id: "slate",
    name: "Slate",
    title: "Midnight Slate",
    description: "Subtle atmospheric navy and slate glow.",
    base: "#060911",
    accent: "#CEE0F5",
    dots: { dark: "#9DBBDC", light: "#14528F" },
    glow: "rgba(20, 82, 145, 0.44)",
    edge: "rgba(206, 224, 245, 0.24)",
    scrim: [[0, 0.34], [0.32, 0], [0.75, 0.58], [1, 0.86]],
    orbs: [
      { rgb: "135, 65, 82", alpha: 0.3, x: [0.17, 0.22], y: [0.18, 0.24], scale: 0.55 },
      { rgb: "20, 82, 145", alpha: 0.48, x: [0.47, 0.53], y: [0.33, 0.28], scale: 0.65 },
      { rgb: "90, 125, 160", alpha: 0.24, x: [0.77, 0.83], y: [0.25, 0.19], scale: 0.5 },
      { rgb: "22, 70, 125", alpha: 0.42, x: [0.53, 0.47], y: [0.62, 0.68], scale: 0.68 },
    ],
    preview: "linear-gradient(150deg, #7E4050, #14528F 54%, #060911)",
  },
  {
    id: "black",
    name: "Black",
    title: "Pure Black",
    description: "OLED true black for minimal distraction.",
    base: "#000000",
    accent: "#FFFFFF",
    dots: { dark: "#F5F5F5", light: "#3A3A3A" },
    glow: "rgba(255, 255, 255, 0.10)",
    edge: "rgba(255, 255, 255, 0.24)",
    scrim: [],
    orbs: [],
    preview: "linear-gradient(150deg, #1C1C1E, #000000 70%)",
  },
];

export const findStageTheme = (id: string) =>
  STAGE_THEMES.find((theme) => theme.id === id) ?? STAGE_THEMES[0];

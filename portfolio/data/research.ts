export interface Shot {
  src: string;
  alt: string;
  caption: string;
  w: number;
  h: number;
}

// Screens from the public ADRS research showcase.
export const shots: Shot[] = [
  {
    src: "adrs-diagnosis",
    alt: "ADRS Smart Diagnostics screen with a lesion mask over a cattle photograph and a predicted condition panel",
    caption: "Smart Diagnostics prototype. Screen values are examples.",
    w: 1900,
    h: 997,
  },
  {
    src: "adrs-map",
    alt: "ADRS geospatial screen with a case marker and a timeline player",
    caption: "Geospatial module, built by a teammate.",
    w: 1920,
    h: 1080,
  },
];

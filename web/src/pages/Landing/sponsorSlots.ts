import type { CSSProperties } from "react";

export type Tier = "gold" | "silver" | "bronze" | "inKind";

// same numbers as the .hero-piece variables
export interface Place {
  dx: number;
  dy: number;
  dw: number;
  mx: number;
  my: number;
  mw: number;
}

// same numbers as the .hero-text variables
export interface TextPlace {
  dty: number;
  dts: number;
  mty: number;
  mts: number;
}

export interface SponsorSlot {
  tier: Tier;
  name?: string;
  logo?: string;
  url?: string;
  banner: Place;
  ribbon: Place;
}

export interface TierSign {
  tier: Tier;
  label: string;
  sign: Place;
}

const place = (dx: number, dy: number, dw: number, mx: number, my: number, mw: number): Place => ({
  dx,
  dy,
  dw,
  mx,
  my,
  mw,
});

// the css variables .hero-piece and .hero-text read
export const cssVars = (values: Place | TextPlace) =>
  Object.fromEntries(
    Object.entries(values).map(([key, value]) => [`--${key}`, value]),
  ) as CSSProperties;

export const titleSign: Place = place(810, 250, 940, 30, 119, 329);

export const titleText: TextPlace = { dty: 141, dts: 136, mty: 49, mts: 47 };
export const tierText: TextPlace = { dty: 58, dts: 67, mty: 14.5, mts: 17 };

export const ribbonText: Record<Tier, TextPlace> = {
  gold: { dty: 38, dts: 45, mty: 9.5, mts: 10 },
  silver: { dty: 38, dts: 45, mty: 9.5, mts: 10 },
  bronze: { dty: 38, dts: 45, mty: 9.5, mts: 10 },
  inKind: { dty: 17, dts: 19.4, mty: 9, mts: 9.5 },
};

export const tierSigns: TierSign[] = [
  { tier: "gold", label: "GOLD PATRONS", sign: place(950, 600, 660, 115, 236, 165) },
  { tier: "silver", label: "SILVER PATRONS", sign: place(930, 1450, 690, 110, 466, 172.5) },
  { tier: "bronze", label: "BRONZE PATRONS", sign: place(910, 2290, 750, 100, 701, 187.5) },
  { tier: "inKind", label: "IN-KIND PARTNERS", sign: place(910, 3110, 750, 101, 901, 187.5) },
];

export const sponsorSlots: SponsorSlot[] = [
  {
    tier: "gold",
    banner: place(740, 770, 340, 65, 276, 85),
    ribbon: place(652, 1286, 506, 42, 406, 126.5),
  },
  {
    tier: "gold",
    banner: place(1480, 770, 340, 250, 276, 85),
    ribbon: place(1392, 1286, 506, 227, 406, 126.5),
  },
  {
    tier: "silver",
    banner: place(740, 1610, 340, 60, 506, 85),
    ribbon: place(652, 2118, 506, 38, 636, 126.5),
  },
  {
    tier: "silver",
    banner: place(1480, 1610, 340, 245, 506, 85),
    ribbon: place(1392, 2118, 506, 223, 636, 126.5),
  },
  {
    tier: "bronze",
    banner: place(740, 2460, 340, 60, 741, 85),
    ribbon: place(652, 2878, 506, 38, 846, 126.5),
  },
  {
    tier: "bronze",
    banner: place(1480, 2460, 340, 245, 741, 85),
    ribbon: place(1392, 2878, 506, 223, 846, 126.5),
  },
  {
    tier: "inKind",
    banner: place(660, 3260, 204, 42, 951, 61),
    ribbon: place(653, 3509, 222, 15, 1024, 114),
  },
  {
    tier: "inKind",
    banner: place(920, 3260, 204, 165, 951, 61),
    ribbon: place(913, 3509, 222, 138, 1024, 114),
  },
  {
    tier: "inKind",
    banner: place(1180, 3260, 204, 288, 951, 61),
    ribbon: place(1173, 3509, 222, 261, 1024, 114),
  },
  {
    tier: "inKind",
    banner: place(1440, 3260, 204, 103, 1061, 61),
    ribbon: place(1433, 3509, 222, 76, 1134, 114),
  },
  {
    tier: "inKind",
    banner: place(1700, 3260, 204, 227, 1061, 61),
    ribbon: place(1693, 3509, 222, 200, 1134, 114),
  },
];

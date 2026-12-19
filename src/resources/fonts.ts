// Fonts are bundled from the `geist` package instead of next/font/google, so the site builds
// without fetching from Google Fonts. The "classic" aesthetic uses Geist and Geist Mono; the
// other aesthetics' font names point at the same two fonts so their presets still type-check.
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";

export const fontFamilies = {
  geist: GeistSans,
  geistMono: GeistMono,
  instrumentSerif: GeistSans,
  interTight: GeistSans,
  jetbrainsMono: GeistMono,
  bricolage: GeistSans,
};

export type FontFamily = keyof typeof fontFamilies;

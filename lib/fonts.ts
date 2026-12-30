import { Hanken_Grotesk } from "next/font/google"

// P20: single family for the whole public site (marketing, auth and the
// public booking/manage/feedback pages). Hanken Grotesk replaces Bodoni Moda
// (--serif), Geist (--sans) and Geist Mono (--mono); the logged-in app under
// /app keeps its own fonts and is not affected.
export const hanken = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
})

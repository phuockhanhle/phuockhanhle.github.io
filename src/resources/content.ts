// Picks the site's language at build time. NEXT_PUBLIC_LOCALE=fr builds the French site
// (served under /fr); anything else builds the English one.
import * as en from "./content.en";
import * as fr from "./content.fr";

export const locale = process.env.NEXT_PUBLIC_LOCALE === "fr" ? "fr" : "en";
const c = locale === "fr" ? fr : en;

export const person = c.person;
export const social = c.social;
export const newsletter = c.newsletter;
export const backToTop = c.backToTop;
export const home = c.home;
export const about = c.about;
export const blog = c.blog;
export const work = c.work;
export const gallery = c.gallery;
export const search = c.search;
export const footer = c.footer;
export const ui = c.ui;

// Project pages are written once per language: src/app/work/projects (en), projects-fr (fr)
export const projectsFolder = locale === "fr" ? "projects-fr" : "projects";

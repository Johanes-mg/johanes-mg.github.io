#!/usr/bin/env node
/**
 * Régénère le bloc statique de projets dans index.html à partir de
 * images/projet/index.json.
 *
 * Le site reste dynamique (filtres, lightbox, FR/EN), mais ce bloc garantit que
 * les projets sont présents dès le HTML initial pour le SEO et pour les IA ou
 * moteurs qui n'exécutent pas JavaScript.
 *
 * Utilisation :
 *   node scripts/generer-projets.mjs
 */
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const racine = join(dirname(fileURLToPath(import.meta.url)), "..");
const cheminIndex = join(racine, "images", "projet", "index.json");
const cheminHtml = join(racine, "index.html");
const DEBUT = "<!-- PROJETS:DEBUT -->";
const FIN = "<!-- PROJETS:FIN -->";
const INDENTATION = " ".repeat(14);
const LANGUE = "en";

function echapperHtml(valeur) {
  return String(valeur == null ? "" : valeur).replace(/[&<>"']/g, (caractere) => {
    if (caractere === "&") return "&amp;";
    if (caractere === "<") return "&lt;";
    if (caractere === ">") return "&gt;";
    if (caractere === '"') return "&quot;";
    return "&#39;";
  });
}

function descriptionProjet(projet) {
  if (typeof projet.description === "string") return projet.description;
  if (!projet.description) return "";
  return projet.description[LANGUE] || projet.description.en || "";
}

function carteProjet(projet) {
  const ouvert = projet.openSource === true;
  return [
    '<li class="item-projet actif" data-categorie="' +
      echapperHtml(projet.categorie) +
      '" data-opensource="' +
      ouvert +
      '" data-projet-id="' +
      echapperHtml(projet.id) +
      '">',
    '  <a href="' + echapperHtml(projet.lien) + '">',
    '    <h3 class="titre-projet">' + echapperHtml(projet.nom) + "</h3>",
    '    <p class="categorie-projet">' +
      echapperHtml(projet.categorie) +
      " - " +
      echapperHtml(projet.technologies) +
      "</p>",
    '    <p class="description-projet">' +
      echapperHtml(descriptionProjet(projet)) +
      "</p>",
    "  </a>",
    "</li>",
  ].join("\n");
}

const donnees = JSON.parse(await readFile(cheminIndex, "utf8"));
const projets = Array.isArray(donnees) ? [] : donnees.projets;

if (!Array.isArray(projets) || projets.length === 0) {
  throw new Error(
    "Aucun projet trouvé dans " +
      cheminIndex +
      ". Attendu : { \"projets\": [ ... ] }.",
  );
}

let html = await readFile(cheminHtml, "utf8");
const eol = html.includes("\r\n") ? "\r\n" : "\n";

const debut = html.indexOf(DEBUT);
const fin = html.indexOf(FIN);
if (debut === -1 || fin === -1 || fin < debut) {
  throw new Error(
    "Marqueurs introuvables dans index.html. Ajoute " +
      DEBUT +
      " et " +
      FIN +
      " autour de la liste des projets.",
  );
}

const bloc = projets
  .map((projet) => carteProjet(projet).replace(/\n/g, eol))
  .map((carte) =>
    carte
      .split(eol)
      .map((ligne) => INDENTATION + ligne)
      .join(eol),
  )
  .join(eol);

html =
  html.slice(0, debut + DEBUT.length) +
  eol +
  bloc +
  eol +
  INDENTATION +
  html.slice(fin);

await writeFile(cheminHtml, html, "utf8");
console.log(
  "index.html mis à jour : " + projets.length + " projets pré-rendus depuis index.json.",
);

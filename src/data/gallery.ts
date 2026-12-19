import photo0 from "@/assets/galerij-nacho-in-de-tuin.jpg.asset.json";
import photo1 from "@/assets/galerij-nacho-thuis.jpg.asset.json";
import photo2 from "@/assets/galerij-nacho-op-de-vloer.jpg.asset.json";
import photo3 from "@/assets/galerij-luna-met-speeltje.jpg.asset.json";
import photo4 from "@/assets/galerij-luna-aan-het-rusten.jpg.asset.json";
import photo5 from "@/assets/galerij-samen-op-de-bank.jpg.asset.json";
import photo6 from "@/assets/galerij-hondjes-met-het-gezin.jpg.asset.json";
import photo7 from "@/assets/galerij-nacho-in-zijn-mand.jpg.asset.json";
import photo8 from "@/assets/galerij-nacho-en-luna-samen.jpg.asset.json";
import movie from "@/assets/galerij-hondjes-in-beweging.mp4.asset.json";
import poster from "@/assets/galerij-hondjes-in-beweging.jpg.asset.json";
import walkNacho from "@/assets/galerij-nacho-tijdens-de-wandeling.jpg.asset.json";
import walkLuna from "@/assets/galerij-luna-tijdens-de-wandeling.jpg.asset.json";
import christmasNacho from "@/assets/galerij-nacho-bij-de-kerstboom.jpg.asset.json";
import christmasTogether from "@/assets/galerij-samen-in-kerstsfeer.jpg.asset.json";
import christmasDogs from "@/assets/galerij-onze-hondjes-met-kerst.jpg.asset.json";
import houseNacho from "@/assets/galerij-nacho-in-zijn-huisje.jpg.asset.json";
import sunshineLuna from "@/assets/galerij-luna-in-de-zon.jpg.asset.json";

const assetUrl = (url: string) => new URL(url, "https://oro-del-amor.lovable.app").href;

export type GalleryItem = { title: string; image: string; video?: string };

export const gallery: GalleryItem[] = [
  { title: "Nacho in de tuin", image: assetUrl(photo0.url) },
  { title: "Nacho thuis", image: assetUrl(photo1.url) },
  { title: "Nacho op de vloer", image: assetUrl(photo2.url) },
  { title: "Luna met haar speeltje", image: assetUrl(photo3.url) },
  { title: "Luna aan het rusten", image: assetUrl(photo4.url) },
  { title: "Samen op de bank", image: assetUrl(photo5.url) },
  { title: "Onze hondjes met het gezin", image: assetUrl(photo6.url) },
  { title: "Nacho in zijn mand", image: assetUrl(photo7.url) },
  { title: "Nacho en Luna samen", image: assetUrl(photo8.url) },
  { title: "Onze hondjes in beweging", image: assetUrl(poster.url), video: assetUrl(movie.url) },
  { title: "Nacho tijdens de wandeling", image: assetUrl(walkNacho.url) },
  { title: "Luna tijdens de wandeling", image: assetUrl(walkLuna.url) },
  { title: "Nacho bij de kerstboom", image: assetUrl(christmasNacho.url) },
  { title: "Samen in kerstsfeer", image: assetUrl(christmasTogether.url) },
  { title: "Onze hondjes met kerst", image: assetUrl(christmasDogs.url) },
  { title: "Nacho in zijn huisje", image: assetUrl(houseNacho.url) },
  { title: "Luna in de zon", image: assetUrl(sunshineLuna.url) },
];

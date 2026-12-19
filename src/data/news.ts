import logo from "@/assets/oro-del-amor-logo-nieuw.png";
import lunaImg from "@/assets/luna-profiel-oro-del-amor.png";
import puppies from "@/assets/puppies.jpg";
import { gallery } from "@/data/gallery";

export type NewsItem = {
  id: string;
  /** Soort bericht, bijv. "Verwachte pups", "Pups geboren", "Update". */
  category: string;
  /** Vrije datumtekst, bijv. "November 2026". */
  date?: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  link?: { to: "/contact" | "/pups" | "/faq" | "/onze-honden" | "/wie-zijn-wij" | "/wachtlijst" | "/galerij"; label: string };
};

/** Nieuwste bericht bovenaan; de carrousel op de homepagina toont ze in deze volgorde. */
export const news: NewsItem[] = [
  {
    id: "galerij",
    category: "Nieuws",
    date: "December 2026",
    title: "Bekijk onze hondjes in onze galerij",
    text: "Onze galerij staat online! Geniet mee van de foto's en filmpjes van onze hondjes en neem een kijkje in ons dagelijkse leven.",
    image: gallery[8]?.image ?? logo,
    imageAlt: "Nacho en Luna samen",
    link: { to: "/galerij", label: "Bekijk onze galerij" },
  },
  {
    id: "website-online",
    category: "Nieuws",
    date: "November 2026",
    title: "Welkom op onze nieuwe website",
    text: "Oro Del Amor heeft een eigen website! Hier lees je voortaan al het nieuws over onze honden, toekomstige nestjes en pups.",
    image: logo,
    imageAlt: "Logo van Oro Del Amor Pomeranians",
  },
  {
    id: "verwachte-pups",
    category: "Verwachte pups",
    title: "Nog geen nestje gepland",
    text: "Zodra er een nestje verwacht wordt, lees je het hier als eerste. Wil je niets missen? Zet je dan op onze wachtlijst.",
    image: puppies,
    imageAlt: "Drie Pomeranian pups in een linnen mand",
    link: { to: "/wachtlijst", label: "Op de wachtlijst" },
  },
  {
    id: "luna",
    category: "Update",
    title: "Luna, uit Poms Jewels of my heart",
    text: "Luna is geboren op 18 oktober 2025 en komt uit kennel Poms Jewels of my heart. Ze heeft haar plekje in ons gezin helemaal gevonden.",
    image: lunaImg,
    imageAlt: "Luna, onze crèmekleurige Pomeranian",
  },
];

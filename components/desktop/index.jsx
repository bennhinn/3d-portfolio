import cfg from "../../content/desktop.json";
import Engine from "../Engine";
import About from "./About";
import Contact from "./Contact";
import Dot from "./Dot";
import Hero from "./Hero";
import Lens from "./Lens";
import Music from "./Music";
import Posters from "./Posters";
import Work from "./Work";

const parts = [Lens, Hero, About, Work, Posters, Music, Contact, Dot];

export default function Page({ fit, hold }) {
  return <Engine ref={hold} cfg={cfg} fit={fit} parts={parts} />;
}

import amizade from "./amizade";
import amor from "./amor";
import autoestima from "./autoestima";
import cinema_e_anime from "./cinema-e-anime";
import coragem from "./coragem";
import engracadas from "./engracadas";
import espiritualidade from "./espiritualidade";
import familia from "./familia";
import fe from "./fe";
import felicidade from "./felicidade";
import filosoficas from "./filosoficas";
import foco from "./foco";
import gratidao from "./gratidao";
import liberdade from "./liberdade";
import motivacional from "./motivacional";
import mudanca from "./mudanca";
import paciencia from "./paciencia";
import sabedoria from "./sabedoria";
import saude from "./saude";
import superacao from "./superacao";
import trabalho from "./trabalho";
import type { FraseType } from "./types";

const Frases: FraseType[] = [
  motivacional,
  amor,
  amizade,
  superacao,
  sabedoria,
  felicidade,
  foco,
  familia,
  autoestima,
  gratidao,
  trabalho,
  espiritualidade,
  saude,
  mudanca,
  coragem,
  paciencia,
  liberdade,
  engracadas,
  fe,
  filosoficas,
  cinema_e_anime,
];

export type { Frase, FraseType } from "./types";
export default Frases;

import type { FraseType } from "./data/types";
import motivacional from "./data/motivacional";
import amor from "./data/amor";
import amizade from "./data/amizade";
import superacao from "./data/superacao";
import sabedoria from "./data/sabedoria";
import felicidade from "./data/felicidade";
import foco from "./data/foco";
import familia from "./data/familia";
import autoestima from "./data/autoestima";
import gratidao from "./data/gratidao";
import trabalho from "./data/trabalho";
import espiritualidade from "./data/espiritualidade";
import saude from "./data/saude";
import mudanca from "./data/mudanca";
import coragem from "./data/coragem";
import paciencia from "./data/paciencia";
import liberdade from "./data/liberdade";
import engracadas from "./data/engracadas";
import fe from "./data/fe";
import filosoficas from "./data/filosoficas";
import cinema_e_anime from "./data/cinema-e-anime";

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

export type { FraseType, Frase } from "./data/types";
export default Frases;

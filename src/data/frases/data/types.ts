export type Frase = {
  id: string;
  text: string;
  autor?: string;
  tags?: string[];
  favorito?: boolean;
};

export type FraseType = {
  id: string;
  frases: Frase[];
};

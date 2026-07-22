import { useCallback, useState } from "react";
import Frases, { type Frase } from "./Frases";

export function useFraseAleatoria(categoriaId: string) {
  const categoria = Frases.find((c) => c.id === categoriaId);

  const [vistas, setVistas] = useState<Set<string>>(new Set());
  const [frase, setFrase] = useState<Frase | null>(null);

  const [historico, setHistorico] = useState<Frase[]>([]);
  const [indice, setIndice] = useState(-1);


  const proxima = useCallback(() => {
    if (!categoria) return;

    let disponiveis = categoria.frases.filter(
      (f) => !vistas.has(f.id)
    );


    if (disponiveis.length === 0) {
      const semAUltima = categoria.frases.filter(
        (f) => f.id !== frase?.id
      );

      disponiveis =
        semAUltima.length > 0
          ? semAUltima
          : categoria.frases;

      setVistas(new Set());
    }


    const escolhida =
      disponiveis[
      Math.floor(Math.random() * disponiveis.length)
      ];


    setFrase(escolhida);

    setHistorico((prev) => [
      ...prev.slice(0, indice + 1),
      escolhida,
    ]);

    setIndice((prev) => prev + 1);


    setVistas((prev) =>
      new Set(prev).add(escolhida.id)
    );

  }, [categoria, vistas, frase, indice]);



  const anterior = useCallback(() => {
    if (indice <= 0) return;


    const novaPosicao = indice - 1;

    setIndice(novaPosicao);
    setFrase(historico[novaPosicao]);

  }, [indice, historico]);



  return {
    frase,
    proxima,
    anterior,
    podeVoltar: indice > 0,
    categoria,
  };
}
import { useCallback, useState } from "react";
import Frases, { type Frase } from "./frases";

/**
 * Hook para obter frases aleatórias de uma categoria sem repetir
 * até esgotar todas as frases dessa categoria.
 *
 * Guarda o progresso em memória (useState). Se quiseres persistência
 * entre sessões da app, passa `storage.get`/`storage.set` (AsyncStorage,
 * localStorage, etc.) para carregar/gravar o array `vistas` inicial.
 *
 * Uso:
 *   const { frase, proxima } = useFraseAleatoria("Motivacional");
 *   <Text>{frase?.text}</Text>
 *   <Button onPress={proxima} title="Próxima frase" />
 */
export function useFraseAleatoria(categoriaId: string) {
  const categoria = Frases.find((c) => c.id === categoriaId);
  const [vistas, setVistas] = useState<Set<string>>(new Set());
  const [frase, setFrase] = useState<Frase | null>(null);

  const proxima = useCallback(() => {
    if (!categoria) return;

    let disponiveis = categoria.frases.filter((f) => !vistas.has(f.id));

    // Se já viste todas, reinicia o ciclo (evita repetir a mesma duas vezes seguidas)
    if (disponiveis.length === 0) {
      const semAUltima = categoria.frases.filter((f) => f.id !== frase?.id);
      disponiveis = semAUltima.length > 0 ? semAUltima : categoria.frases;
      setVistas(new Set());
    }

    const escolhida =
      disponiveis[Math.floor(Math.random() * disponiveis.length)];

    setFrase(escolhida);
    setVistas((prev) => new Set(prev).add(escolhida.id));
  }, [categoria, vistas, frase]);

  return { frase, proxima, categoria };
}

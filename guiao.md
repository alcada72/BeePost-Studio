useEffect(() => {
const unsubscribe = navigation.addListener("beforeRemove", (e) => {
e.preventDefault();

    Alert.alert(
      "Sair",
      "Tem certeza que deseja sair?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Sair",
          style: "destructive",
          onPress: () => navigation.dispatch(e.data.action),
        },
      ]
    );

});

return unsubscribe;
}, [navigation]);

BeePost
BeePost Studio

import React, { useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useFraseAleatoria } from "./useFraseAleatoria";

export default function TelaFrases() {
const { frase, proxima } = useFraseAleatoria("Motivacional");

// Mostra logo uma frase assim que o ecrã abre
useEffect(() => {
proxima();
}, []);

return (
<View style={styles.container}>
<Text style={styles.texto}>{frase?.text}</Text>

      <TouchableOpacity style={styles.botao} onPress={proxima}>
        <Text style={styles.botaoTexto}>Próxima frase</Text>
      </TouchableOpacity>
    </View>

);
}

const styles = StyleSheet.create({
container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
texto: { fontSize: 20, textAlign: "center", marginBottom: 24 },
botao: { backgroundColor: "#333", paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
botaoTexto: { color: "#fff", fontWeight: "600" },
});

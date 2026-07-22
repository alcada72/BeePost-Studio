import Frases from "@/src/data/frases/Frases";
import * as Notifications from "expo-notifications";

export async function scheduleFrasesNotifications() {
  await Notifications.cancelAllScheduledNotificationsAsync();

  // Junta todas as frases
  const todasFrases = Frases.flatMap((categoria) => categoria.frases);
  const id = Frases.flatMap((texto) => texto.id);

  // Agenda 30 dias
  for (let i = 0; i < 30; i++) {
    const fraseManha =
      todasFrases[Math.floor(Math.random() * todasFrases.length)];

    const fraseTarde =
      todasFrases[Math.floor(Math.random() * todasFrases.length)];


    // 06:00
    const dataManha = new Date();
    dataManha.setDate(dataManha.getDate() + i);
    dataManha.setHours(6, 0, 0, 0);

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "☀️ Frase do dia",
        body: fraseManha.text,
        data: {
          fraseId: id,
        },
      },

      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: dataManha,
        channelId: "frases",
      },
    });

    // 18:00
    const dataTarde = new Date();
    dataTarde.setDate(dataTarde.getDate() + i);
    dataTarde.setHours(18, 0, 0, 0);

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "🌙 Momento de reflexão",
        body: fraseTarde.text,
        data: {
          fraseId: id,
        },

      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: dataTarde,
        channelId: "frases",
      },
    });
  }
}
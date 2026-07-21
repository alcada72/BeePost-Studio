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

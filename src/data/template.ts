import { Dimensions } from "react-native";

const window = Dimensions.get("window");

const width = window.width - 24;
const height = window.height - width + 24;

export type TemplatePronto = {
  id: string;
  name: string;
  thumbnail: any;
  config: Editor;
};

const TEMPLATES_PRONTOS: TemplatePronto[] = [
  {
    id: "dark_neon",
    name: "Anúncio Neon",
    thumbnail: require("@/assets/templates/thumb-um.jpeg"),
    config: {
      align: "left",
      background: { color: "#000", type: "solid" },
      color: "#EAB308",
      fontFamily: "Poppins",
      fontSize: 60,
      fontStyle: "normal",
      opacity: 1,
      rotation: 0,
      scale: 1,
      text: "Ser dono do teu tempo é uma das formas mais valiosas de liberdade",
      userPosition: {
        AVATAR_SIZE: 83,
        AVATAR_X: 50,
        AVATAR_Y: 337.5,
        NAME_X: 150,
        NAME_Y: 377.5,
        USER_NAME_X: 150,
        USER_NAME_Y: 407.5,
      },
      x: 50,
      y: 553,
    },
  },
  {
    id: "vibe_amarela",
    name: "Motivacional Amarelo",
    thumbnail: require("@/assets/templates/thumb-tres.jpeg"),
    config: {
      align: "center",
      background: { color: "#000", type: "solid" },
      color: "#FFFF",
      fontFamily: "Playfair",
      fontSize: 68,
      fontStyle: "normal",
      opacity: 1,
      rotation: 0,
      scale: 1,
      text: "Escreva algo aqui",
      userPosition: {
        AVATAR_SIZE: 83,
        AVATAR_X: 270,
        AVATAR_Y: 170,
        NAME_X: 362,
        NAME_Y: 209,
        USER_NAME_X: 362,
        USER_NAME_Y: 237,
      },
      x: 30,
      y: 562.5,
    },
  },
  {
    id: "dark_neon",
    name: "Anúncio Neon",
    thumbnail: require("@/assets/templates/thumb-dois.jpeg"),
    config: {
      align: "center",
      background: {
        colors: ["#ff512f", "#dd2476"],
        end: { x: 336, y: 366 },
        start: { x: 0, y: 0 },
        type: "gradient",
      },
      color: "#FFFF",
      fontFamily: "Playfair",
      fontSize: 68,
      fontStyle: "normal",
      opacity: 1,
      rotation: 0,
      scale: 1,
      text: "Escreva algo aqui",
      userPosition: {
        AVATAR_SIZE: 83,
        AVATAR_X: 270,
        AVATAR_Y: 900,
        NAME_X: 362,
        NAME_Y: 940,
        USER_NAME_X: 362,
        USER_NAME_Y: 965,
      },
      x: 30,
      y: 562.5,
    },
  },
  {
    id: "Imagem_de_arte",
    name: "Textto com imagem",
    thumbnail: require("@/assets/templates/thumb-quatro.jpeg"),
    config: {
      align: "center",
      background: {
        opacity: 1,
        position: {
          x: -200,
          y: -68.75,
          z: 1,
        },
        rotation: 0,
        scale: 1.55,
        type: "image",
        uri: "",
      },
      color: "#EAB308",
      fontFamily: "Poppins",
      fontSize: 60,
      fontStyle: "normal",
      opacity: 1,
      rotation: 0,
      scale: 1,
      text: "Não é o mais forte que sobrevive, é o que melhor se adapta às mudanças",
      userPosition: {
        AVATAR_SIZE: 66,
        AVATAR_X: 270,
        AVATAR_Y: 686,
        NAME_X: 350,
        NAME_Y: 711.5,
        USER_NAME_X: 350,
        USER_NAME_Y: 742.5,
      },
      x: 30,
      y: 832,
    },
  },
];

export default TEMPLATES_PRONTOS;

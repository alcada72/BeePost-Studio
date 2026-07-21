export const FONT_FILES = {
  Playfair: {
    normal: require("@/assets/fonts/PlayfairDisplay-Regular.ttf"),
    italic: require("@/assets/fonts/PlayfairDisplay-Italic.ttf"),
  },

  Roboto: {
    normal: require("@/assets/fonts/Roboto-Regular.ttf"),
    italic: require("@/assets/fonts/Roboto-Italic.ttf"),
  },

  Poppins: {
    normal: require("@/assets/fonts/Poppins-Regular.ttf"),
    italic: require("@/assets/fonts/Poppins-Italic.ttf"),
  },

  Montserrat: {
    normal: require("@/assets/fonts/Montserrat-Regular.ttf"),
    italic: require("@/assets/fonts/Montserrat-Italic.ttf"),
  },

  Oi: {
    normal: require("@/assets/fonts/Oi-Regular.ttf"),
    italic: null,
  },
  ArchivoBlack: {
    normal: require("@/assets/fonts/ArchivoBlack-Regular.ttf"),
    italic: null,
  }
};

export type FontId = keyof typeof FONT_FILES;
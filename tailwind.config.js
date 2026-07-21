/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Fundo
        background: {
          light: "#FFFFFF",
          dark: "#000",
        },

        // Cor primária (azul)
        primary: {
          DEFAULT: "#eab308",
          dark: "#1E40AF",
        },

        // Sucesso / enviado
        success: "#22C55E",

        // Destaque (roxo)
        accent: "#8B5CF6",

        // Texto
        text: {
          primary: "#fff",
          dark: "#000",
        },
      },
    },
  },
  plugins: [],
};

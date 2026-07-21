import { EditorState } from "../mok";

export class EditorService {
  /**
   * Cria um projeto vazio
   */
  static createProject(
    width: number,
    height: number
  ): EditorState {
    return {
      version: 1,

      canvas: {
        width,
        height,
      },

      background: {
        type: "gradient",
        colors: ["#1e293b", "#0f172a"],
        start: {
          x: 0,
          y: 0,
        },
        end: {
          x: width,
          y: height,
        },
      },

      objects: [],
    };
  }

  /**
   * Salvar para o banco
   */
  static serialize(editor: EditorState): string {
    return JSON.stringify(editor);
  }

  /**
   * Abrir do banco
   */
  static deserialize(json: string): EditorState {
    return JSON.parse(json);
  }
}
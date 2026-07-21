type FontStyle = "normal" | "italic";
type Align = "left" | 'center' | "right"

type UserPosition = {
  AVATAR_SIZE: number,
  AVATAR_X: number,
  AVATAR_Y: number,

  NAME_X: number,
  NAME_Y: number,

  USER_NAME_X: number,
  USER_NAME_Y: number,
}

type Position = {
  x: number;
  y: number;
  z?: number
};

type GradientBackground = {
  type: "gradient";
  colors: string[];
  start: Position;
  end: Position;
};

type SolidBackground = {
  type: "solid";
  color: string;
};

type ImageBackground = {
  type: "image";
  uri: string;

  scale: number;
  rotation: number;
  opacity: number;

  position: Position;
};


type Background =
  | SolidBackground
  | GradientBackground
  | ImageBackground;

type Editor = {
  text: string;
  fontSize: number;
  color: string;
  fontFamily: string;
  fontStyle: FontStyle;
  opacity: number;
  rotation: number;
  scale: number;
  align: Align,
  x: number;
  y: number;
  userPosition: UserPosition,
  background: Background,
  elemetes?: CanvasElement,
  permisions?: Permision
}

type CanvasElement =
  | {
    id: string;
    type: "image";
    uri: any;
    x: number;
    y: number;
    scale: number;
    rotation: number;
    opacity: number;
  }
  | {
    id: string;
    type: "emoji";
    emoji: string;
    x: number;
    y: number;
    scale: number;
    rotation: number;
  };


type Permision = {
  changeBackground: boolean,
  changeColorText: boolean,
}
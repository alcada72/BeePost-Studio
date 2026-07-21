import { Tools } from "@/src/types/tools";
import React from "react";
import { EmojiTool } from "./emoji-tools";
import { PickerBackgroundStudio } from "./pick-background";
import { TextTool } from "./text-tools";

type Props = {
  tool: Tools;
  editor: Editor;
  setEditor: React.Dispatch<React.SetStateAction<Editor>>;
};

export function StudioTools({ tool, setEditor, editor }: Props) {
  switch (tool) {
    case "text":
      return <TextTool editor={editor} onChange={setEditor} />;

    case "background":
      return <PickerBackgroundStudio editor={editor} onChange={setEditor} />;

    case "emoji":
      return <EmojiTool onChange={setEditor} />;

    case "none":
      return null;

    default:
      return null;
  }
}

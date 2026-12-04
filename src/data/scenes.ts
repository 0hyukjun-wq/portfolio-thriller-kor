import { Scene } from "./types";
import { introScenes } from "./introScenes";
import { reportScenes } from "./reportScenes";
import { escapeScenes } from "./escapeScenes";

export type { Scene };

export const scenes: Record<string, Scene> = {
  ...introScenes,
  ...reportScenes,
  ...escapeScenes,
};

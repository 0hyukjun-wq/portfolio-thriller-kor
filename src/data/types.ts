export interface Scene {
  paragraphs: string[];
  hint: string;
  choices: Record<string, string>;
  nextScene?: string;
  autoNextDelay?: number;
}

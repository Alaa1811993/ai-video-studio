export type ActiveTab = 'script' | 'storyboard' | 'voice' | 'video';

export interface Scene {
  id: string;
  sceneNumber: number;
  title?: string;
  heading?: string;
  action?: string;
  narration: string;
  visualPrompt: string;
  imageUrl?: string;
  durationInSeconds?: number;
  isRendering?: boolean;
}
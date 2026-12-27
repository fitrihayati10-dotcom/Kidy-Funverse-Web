export type IslandCategory = 'Islami' | 'Kreatif' | 'Logika' | 'Bahasa' | 'Dunia';

export type GameMode =
  | 'coloring'
  | 'maze'
  | 'quiz'
  | 'counting'
  | 'tracing'
  | 'puzzle'
  | 'memory'
  | 'word_builder'
  | 'sorting'
  | 'color_shape_3d';

export type AvatarId = 'boy' | 'girl';

export type AppScreen =
  | 'splash'
  | 'home'
  | 'island'
  | 'activity'
  | 'profile'
  | 'rewards'
  | 'certificate'
  | 'settings';

export interface UserProfile {
  name: string;
  avatar: AvatarId;
}

export interface SoundSettings {
  sfx: boolean;
  music: boolean;
  voice: boolean;
}

export interface AppState {
  profile: UserProfile;
  settings: SoundSettings;
  progress: Record<string, number>; // key: `${islandId}-${level}` -> 1 | 2 | 3
}

export interface IslandDefinition {
  id: number;
  slug: string;
  title: string;
  emoji: string;
  category: IslandCategory;
  description: string;
  accentColor: string;
  ledgeColor: string;
  bgGradient: string;
}

export interface QuizOption {
  id: string;
  label: string;
  subLabel?: string;
  isArabic?: boolean;
  visualType?: string;
  colorHex?: string;
}

export interface MemoryCardItem {
  pairId: string;
  label: string;
  visualType: string;
  colorHex?: string;
}

export interface ActivityDefinition {
  islandId: number;
  level: number;
  title: string;
  instruction: string;
  iconTheme: string;
  iconColor: string;
  mode: GameMode;
  // Mode-specific payloads
  coloringSceneId?: string;
  puzzleSceneId?: string;
  puzzleGridSize?: 2 | 3;
  mazeSize?: 5 | 7 | 9;
  mazeSeed?: number;
  mazeStartLabel?: string;
  mazeGoalLabel?: string;
  mazeStartVisual?: string;
  mazeGoalVisual?: string;
  tracingTemplateId?: string;
  tracingLabel?: string;
  tracingIsArabic?: boolean;
  quizPrompt?: string;
  quizPromptArabic?: string;
  quizVisualType?: string;
  quizOptions?: QuizOption[];
  quizCorrectId?: string;
  countingTarget?: number;
  countingVisualType?: string;
  countingItemName?: string;
  countingEquation?: string;
  wordTarget?: string;
  wordSyllables?: string[];
  wordHintVisual?: string;
  wordMeaning?: string;
  sortingItems?: { id: string; label: string; order: number; isArabic?: boolean }[];
  sortingPrompt?: string;
  colorShapeKind?: 'color' | 'shape';
  colorShapeTargetId?: string;
  colorShapePrompt?: string;
  colorShapeChoices?: { id: string; name: string; hex: string; shape?: string }[];
  memoryPairs?: MemoryCardItem[];
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  requiredCount: number;
  visualType: string;
  accentColor: string;
}

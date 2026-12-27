import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Star,
  Volume2,
} from 'lucide-react';
import { IslandDefinition, SoundSettings } from '../types';
import { getActivity } from '../data/activities';
import {
  playColorFillSound,
  playCorrectSound,
  playLevelCompleteSound,
  playTapSound,
  playWrongSound,
  speakIndonesian,
} from '../utils/audio';
import { ColoringGame } from './games/ColoringGame';
import { PuzzleGame } from './games/PuzzleGame';
import { MazeGame } from './games/MazeGame';
import { TracingGame } from './games/TracingGame';
import { MemoryGame } from './games/MemoryGame';
import { QuizGame } from './games/QuizGame';
import { CountingGame } from './games/CountingGame';
import { WordBuilderGame } from './games/WordBuilderGame';
import { SortingGame } from './games/SortingGame';
import { ColorShape3DGame } from './games/ColorShape3DGame';

interface ActivityWorkspaceProps {
  island: IslandDefinition;
  level: number;
  settings: SoundSettings;
  onBackToLevels: () => void;
  onChangeLevel: (nextLevel: number) => void;
  onSaveStars: (islandId: number, level: number, stars: 1 | 2 | 3) => void;
}

export const ActivityWorkspace: React.FC<ActivityWorkspaceProps> = ({
  island,
  level,
  settings,
  onBackToLevels,
  onChangeLevel,
  onSaveStars,
}) => {
  const activity = getActivity(island.id, level);
  const [resetSeed, setResetSeed] = useState(0);
  const [completionStars, setCompletionStars] = useState<1 | 2 | 3 | null>(null);

  useEffect(() => {
    setCompletionStars(null);
  }, [island.id, level]);

  const handleListen = () => {
    playTapSound(settings.sfx);
    const extra = activity.quizPrompt ? ` ${activity.quizPrompt}` : '';
    speakIndonesian(`${activity.title}. ${activity.instruction}${extra}`, settings.voice);
  };

  const handleReset = () => {
    playTapSound(settings.sfx);
    setCompletionStars(null);
    setResetSeed((s) => s + 1);
  };

  const handleComplete = (stars: 1 | 2 | 3) => {
    onSaveStars(island.id, level, stars);
    playLevelCompleteSound(settings.sfx);
    setCompletionStars(stars);
    speakIndonesian(
      `MasyaAllah hebat! Kamu mendapat ${stars} bintang!`,
      settings.voice
    );
  };

  const renderGame = () => {
    const key = `${island.id}-${level}-${resetSeed}`;

    switch (activity.mode) {
      case 'coloring':
        return (
          <ColoringGame
            key={key}
            sceneId={activity.coloringSceneId ?? 'masjid'}
            onColorFill={() => playColorFillSound(settings.sfx)}
            onTap={() => playTapSound(settings.sfx)}
            onComplete={handleComplete}
          />
        );
      case 'puzzle':
        return (
          <PuzzleGame
            key={key}
            sceneId={activity.puzzleSceneId ?? 'pz-1'}
            gridSize={activity.puzzleGridSize ?? 2}
            seed={level * 17 + resetSeed}
            onTap={() => playTapSound(settings.sfx)}
            onCorrect={() => playCorrectSound(settings.sfx)}
            onComplete={handleComplete}
          />
        );
      case 'maze':
        return (
          <MazeGame
            key={key}
            size={activity.mazeSize ?? 5}
            seed={(activity.mazeSeed ?? level) + resetSeed}
            startVisual={activity.mazeStartVisual ?? 'kelinci'}
            goalVisual={activity.mazeGoalVisual ?? 'wortel'}
            startLabel={activity.mazeStartLabel ?? 'Kelinci'}
            goalLabel={activity.mazeGoalLabel ?? 'Wortel'}
            onTap={() => playTapSound(settings.sfx)}
            onWrong={() => playWrongSound(settings.sfx)}
            onComplete={handleComplete}
          />
        );
      case 'tracing':
        return (
          <TracingGame
            key={key}
            templateId={activity.tracingTemplateId ?? 'line-h'}
            onTap={() => playTapSound(settings.sfx)}
            onComplete={handleComplete}
          />
        );
      case 'memory':
        return (
          <MemoryGame
            key={key}
            pairs={activity.memoryPairs ?? []}
            seed={level * 31 + resetSeed}
            onTap={() => playTapSound(settings.sfx)}
            onCorrect={() => playCorrectSound(settings.sfx)}
            onWrong={() => playWrongSound(settings.sfx)}
            onComplete={handleComplete}
          />
        );
      case 'counting':
        return (
          <CountingGame
            key={key}
            target={activity.countingTarget ?? 3}
            visualType={activity.countingVisualType ?? 'apel'}
            itemName={activity.countingItemName ?? 'Apel'}
            equation={activity.countingEquation}
            onTap={() => playTapSound(settings.sfx)}
            onCorrect={() => playCorrectSound(settings.sfx)}
            onComplete={handleComplete}
          />
        );
      case 'word_builder':
        return (
          <WordBuilderGame
            key={key}
            targetWord={activity.wordTarget ?? 'BAJU'}
            syllables={activity.wordSyllables ?? ['BA', 'JU']}
            hintVisual={activity.wordHintVisual ?? 'book'}
            meaning={activity.wordMeaning}
            seed={level * 19 + resetSeed}
            onTap={() => playTapSound(settings.sfx)}
            onCorrect={() => playCorrectSound(settings.sfx)}
            onWrong={() => playWrongSound(settings.sfx)}
            onComplete={handleComplete}
          />
        );
      case 'sorting':
        return (
          <SortingGame
            key={key}
            prompt={activity.sortingPrompt ?? 'Urutkan dengan benar:'}
            items={activity.sortingItems ?? []}
            seed={level * 23 + resetSeed}
            onTap={() => playTapSound(settings.sfx)}
            onCorrect={() => playCorrectSound(settings.sfx)}
            onWrong={() => playWrongSound(settings.sfx)}
            onComplete={handleComplete}
          />
        );
      case 'color_shape_3d':
        return (
          <ColorShape3DGame
            key={key}
            kind={activity.colorShapeKind ?? 'color'}
            prompt={activity.colorShapePrompt ?? 'Pilih yang sesuai!'}
            targetId={activity.colorShapeTargetId ?? ''}
            choices={activity.colorShapeChoices ?? []}
            onCorrect={() => playCorrectSound(settings.sfx)}
            onWrong={() => playWrongSound(settings.sfx)}
            onComplete={handleComplete}
          />
        );
      case 'quiz':
      default:
        return (
          <QuizGame
            key={key}
            prompt={activity.quizPrompt ?? activity.instruction}
            promptArabic={activity.quizPromptArabic}
            visualType={activity.quizVisualType}
            options={activity.quizOptions ?? []}
            correctId={activity.quizCorrectId ?? ''}
            onCorrect={() => playCorrectSound(settings.sfx)}
            onWrong={() => playWrongSound(settings.sfx)}
            onComplete={handleComplete}
          />
        );
    }
  };

  return (
    <section aria-labelledby="activity-title" className="flex flex-col gap-4">
      {/* Top Bar: Back to Levels + Activity Title + "Dengarkan" at Top-Right */}
      <div className="toy-card bg-white/95 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackToLevels}
            aria-label="Kembali ke Daftar Level"
            className="toy-btn toy-btn-white px-3.5 py-2 text-sm font-bold flex items-center gap-1.5 shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Level</span>
          </button>

          <div className="min-w-0">
            <p className="text-xs font-readable font-bold text-sky-600 truncate">
              {island.title} · Aktivitas {level} / 20
            </p>
            <h1 id="activity-title" className="text-lg md:text-2xl font-bold text-slate-800 truncate">
              {activity.title}
            </h1>
          </div>
        </div>

        {/* Top-right "Dengarkan" button */}
        <button
          type="button"
          onClick={handleListen}
          className="toy-btn toy-btn-berry px-4 py-2.5 text-sm font-bold flex items-center gap-2 shrink-0"
        >
          <Volume2 className="w-5 h-5" />
          <span>Dengarkan</span>
        </button>
      </div>

      {/* Instruction + Main Interactive Stage (Plain Crisp White Worksheet Area) */}
      <div className="bg-white rounded-[2rem] border-2 border-slate-200/85 shadow-xl p-4 md:p-7 flex flex-col gap-5">
        <p className="text-center text-sm md:text-base font-readable font-bold text-slate-600 max-w-2xl mx-auto">
          {activity.instruction}
        </p>

        {renderGame()}
      </div>

      {/* Bottom Worksheet Navigation: Kembali | Reset | Selanjutnya */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={level <= 1}
          onClick={() => {
            playTapSound(settings.sfx);
            onChangeLevel(level - 1);
          }}
          className="toy-btn toy-btn-white px-4 py-3 text-sm md:text-base font-bold flex items-center gap-1.5"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Kembali</span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="toy-btn toy-btn-orange px-5 py-3 text-sm md:text-base font-bold flex items-center gap-2"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Reset</span>
        </button>

        <button
          type="button"
          disabled={level >= 20}
          onClick={() => {
            playTapSound(settings.sfx);
            onChangeLevel(level + 1);
          }}
          className="toy-btn toy-btn-sky px-4 py-3 text-sm md:text-base font-bold flex items-center gap-1.5"
        >
          <span>Selanjutnya</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Completion Celebration Modal */}
      {completionStars !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="level-complete-title"
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div className="toy-card bg-white max-w-md w-full p-6 md:p-8 flex flex-col items-center text-center gap-4 animate-pop-bounce">
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`w-12 h-12 ${
                    s <= completionStars
                      ? 'text-amber-500 fill-amber-400 drop-shadow'
                      : 'text-slate-200 fill-slate-100'
                  }`}
                />
              ))}
            </div>

            <h2 id="level-complete-title" className="text-2xl md:text-3xl font-bold text-emerald-600">
              MasyaAllah, Hebat!
            </h2>
            <p className="text-sm md:text-base font-readable font-bold text-slate-600">
              Kamu berhasil menyelesaikan <span className="text-slate-800">{activity.title}</span> dan meraih{' '}
              <span className="text-amber-600">{completionStars} Bintang Emas</span>!
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-2 w-full">
              <button
                type="button"
                onClick={handleReset}
                className="toy-btn toy-btn-white px-4 py-2.5 text-sm font-bold"
              >
                Main Lagi
              </button>
              {level < 20 ? (
                <button
                  type="button"
                  onClick={() => {
                    playTapSound(settings.sfx);
                    onChangeLevel(level + 1);
                  }}
                  className="toy-btn toy-btn-mint px-6 py-2.5 text-base font-bold"
                >
                  Level Berikutnya
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBackToLevels}
                  className="toy-btn toy-btn-sky px-6 py-2.5 text-base font-bold"
                >
                  Daftar Level
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

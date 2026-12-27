import { useCallback, useEffect, useRef, useState } from 'react';
import { AppScreen, AppState, IslandDefinition, SoundSettings, UserProfile } from './types';
import { ISLANDS } from './data/islands';
import {
  activityKey,
  countCompletedActivities,
  countTotalStars,
} from './utils/gameLogic';
import { clearAppProgress, loadAppState, saveAppState } from './utils/storage';
import {
  playTapSound,
  speakChooseIsland,
  speakWelcome,
  startBackgroundMusic,
  stopBackgroundMusic,
  stopSpeech,
} from './utils/audio';
import { KawaiiBackground } from './components/KawaiiBackground';
import { SplashScreen } from './components/SplashScreen';
import { NavShell } from './components/NavShell';
import { IslandMap } from './components/IslandMap';
import { IslandLevels } from './components/IslandLevels';
import { ActivityWorkspace } from './components/ActivityWorkspace';
import { ProfileScreen } from './components/ProfileScreen';
import { RewardsScreen } from './components/RewardsScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { CertificateScreen } from './components/CertificateScreen';

function getInitialScreen(): AppScreen {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return 'home';
    }
  }
  return 'splash';
}

export default function App() {
  const [appState, setAppState] = useState<AppState>(() => loadAppState());
  const [screen, setScreen] = useState<AppScreen>(() => getInitialScreen());
  const [selectedIsland, setSelectedIsland] = useState<IslandDefinition>(ISLANDS[0]);
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const wasHiddenRef = useRef(false);

  const completedCount = countCompletedActivities(appState.progress);
  const totalStars = countTotalStars(appState.progress);

  // Persist appState whenever it changes
  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  // Mirror state to body for testability
  useEffect(() => {
    document.body.dataset.state = screen === 'splash' ? 'splash' : 'playing';
  }, [screen]);

  // Manage background music based on current screen & setting
  useEffect(() => {
    if (screen !== 'splash' && appState.settings.music) {
      startBackgroundMusic(true);
    } else {
      stopBackgroundMusic();
    }
    return () => {
      stopBackgroundMusic();
    };
  }, [screen, appState.settings.music]);

  // Initial welcome speech on splash
  useEffect(() => {
    if (screen === 'splash') {
      speakWelcome(appState.profile.name, appState.settings.voice);
    }
    // Only trigger on mount when starting at splash
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Always return to Splash Screen and speak welcome when reopening after device Home/background
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        wasHiddenRef.current = true;
        stopBackgroundMusic();
        stopSpeech();
      } else if (document.visibilityState === 'visible' && wasHiddenRef.current) {
        wasHiddenRef.current = false;
        setScreen('splash');
        speakWelcome(appState.profile.name, appState.settings.voice);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [appState.profile.name, appState.settings.voice]);

  const handleStartFromSplash = useCallback(() => {
    playTapSound(appState.settings.sfx);
    setScreen('home');
    if (appState.settings.music) {
      startBackgroundMusic(true);
    }
    speakChooseIsland(appState.profile.name, appState.settings.voice);
  }, [appState.profile.name, appState.settings.music, appState.settings.sfx, appState.settings.voice]);

  const handleReplayWelcome = useCallback(() => {
    playTapSound(appState.settings.sfx);
    speakWelcome(appState.profile.name, appState.settings.voice);
  }, [appState.profile.name, appState.settings.sfx, appState.settings.voice]);

  const handleGoSplashHome = useCallback(() => {
    playTapSound(appState.settings.sfx);
    stopBackgroundMusic();
    setScreen('splash');
    speakWelcome(appState.profile.name, appState.settings.voice);
  }, [appState.profile.name, appState.settings.sfx, appState.settings.voice]);

  const handleNavigate = useCallback(
    (next: AppScreen) => {
      playTapSound(appState.settings.sfx);
      setScreen(next);
    },
    [appState.settings.sfx]
  );

  const handleSelectIsland = useCallback(
    (island: IslandDefinition) => {
      playTapSound(appState.settings.sfx);
      setSelectedIsland(island);
      setScreen('island');
    },
    [appState.settings.sfx]
  );

  const handleSelectLevel = useCallback(
    (level: number) => {
      playTapSound(appState.settings.sfx);
      setSelectedLevel(level);
      setScreen('activity');
    },
    [appState.settings.sfx]
  );

  const handleSaveStars = useCallback(
    (islandId: number, level: number, stars: 1 | 2 | 3) => {
      const key = activityKey(islandId, level);
      setAppState((prev) => {
        const current = prev.progress[key] ?? 0;
        const best = Math.max(current, stars);
        if (best === current) return prev;
        return {
          ...prev,
          progress: {
            ...prev.progress,
            [key]: best,
          },
        };
      });
    },
    []
  );

  const handleSaveProfile = useCallback(
    (profile: UserProfile) => {
      playTapSound(appState.settings.sfx);
      setAppState((prev) => ({ ...prev, profile }));
    },
    [appState.settings.sfx]
  );

  const handleUpdateSettings = useCallback((settings: SoundSettings) => {
    playTapSound(settings.sfx);
    setAppState((prev) => ({ ...prev, settings }));
  }, []);

  const handleResetProgress = useCallback(() => {
    playTapSound(appState.settings.sfx);
    setAppState((prev) => clearAppProgress(prev));
  }, [appState.settings.sfx]);

  if (screen === 'splash') {
    return (
      <SplashScreen
        childName={appState.profile.name}
        onStart={handleStartFromSplash}
        onReplayGreeting={handleReplayWelcome}
      />
    );
  }

  return (
    <div className="relative min-h-screen">
      <KawaiiBackground />
      <NavShell
        activeScreen={screen}
        profile={appState.profile}
        completedCount={completedCount}
        totalStars={totalStars}
        onNavigate={handleNavigate}
        onGoSplashHome={handleGoSplashHome}
      >
        {screen === 'home' && (
          <IslandMap
            progress={appState.progress}
            onSelectIsland={handleSelectIsland}
          />
        )}

        {screen === 'island' && (
          <IslandLevels
            island={selectedIsland}
            progress={appState.progress}
            onBack={() => handleNavigate('home')}
            onSelectLevel={handleSelectLevel}
          />
        )}

        {screen === 'activity' && (
          <ActivityWorkspace
            island={selectedIsland}
            level={selectedLevel}
            settings={appState.settings}
            onBackToLevels={() => handleNavigate('island')}
            onChangeLevel={(lvl) => setSelectedLevel(lvl)}
            onSaveStars={handleSaveStars}
          />
        )}

        {screen === 'profile' && (
          <ProfileScreen
            profile={appState.profile}
            onSaveProfile={handleSaveProfile}
          />
        )}

        {screen === 'rewards' && <RewardsScreen completedCount={completedCount} />}

        {screen === 'certificate' && (
          <CertificateScreen
            profile={appState.profile}
            completedCount={completedCount}
            totalStars={totalStars}
          />
        )}

        {screen === 'settings' && (
          <SettingsScreen
            settings={appState.settings}
            onUpdateSettings={handleUpdateSettings}
            onResetProgress={handleResetProgress}
          />
        )}
      </NavShell>
    </div>
  );
}

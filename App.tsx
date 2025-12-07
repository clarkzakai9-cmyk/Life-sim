import React, { useState, useEffect, useCallback } from 'react';
import { CharacterStats, GameEvent, GameState, LifeStage } from './types';
import { INITIAL_STATS, LIFE_STAGE_AGES, MAX_AGE } from './constants';
import { getLifeEvent } from './services/geminiService';
import CharacterStatsDisplay from './components/CharacterStatsDisplay';
import EventCard from './components/EventCard';
import StartScreen from './components/StartScreen';
import GameOverScreen from './components/GameOverScreen';
import LoadingSpinner from './components/LoadingSpinner';
import ThreeDScene from './components/ThreeDScene';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Start);
  const [character, setCharacter] = useState<CharacterStats>(INITIAL_STATS);
  const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lifeSummary, setLifeSummary] = useState<string[]>([]);

  const getLifeStage = (age: number): LifeStage => {
    if (age <= LIFE_STAGE_AGES.Infant) return LifeStage.Infant;
    if (age <= LIFE_STAGE_AGES.Child) return LifeStage.Child;
    if (age <= LIFE_STAGE_AGES.Teenager) return LifeStage.Teenager;
    if (age <= LIFE_STAGE_AGES.YoungAdult) return LifeStage.YoungAdult;
    if (age <= LIFE_STAGE_AGES.Adult) return LifeStage.Adult;
    return LifeStage.Senior;
  };

  const advanceYear = useCallback(async () => {
    if (gameState !== GameState.Playing) return;

    setIsLoading(true);
    setError(null);

    try {
      const newAge = character.age + 1;
      if (newAge > MAX_AGE || character.health <= 0) {
        setGameState(GameState.GameOver);
        setIsLoading(false);
        return;
      }

      const lifeStage = getLifeStage(newAge);
      const event = await getLifeEvent(newAge, lifeStage, character);
      
      setCharacter(prev => ({ ...prev, age: newAge }));
      setCurrentEvent(event);
      setLifeSummary(prev => [...prev, `${newAge} years old: ${event.description.substring(0, 50)}...`]);

    } catch (err) {
      console.error(err);
      setError('Failed to generate a life event. Please try again.');
      // Revert age progression on error
      setCharacter(prev => ({...prev})); 
    } finally {
      setIsLoading(false);
    }
  }, [character, gameState]);

  const handleChoice = (outcome: { health: number; happiness: number; wealth: number; }) => {
    if (isLoading) return;

    setCharacter(prev => ({
      ...prev,
      health: Math.max(0, Math.min(100, prev.health + outcome.health)),
      happiness: Math.max(0, Math.min(100, prev.happiness + outcome.happiness)),
      wealth: Math.max(0, Math.min(1000, prev.wealth + outcome.wealth)),
    }));
    setCurrentEvent(null);
  };

  useEffect(() => {
    if (gameState === GameState.Playing && currentEvent === null) {
        const timeoutId = setTimeout(() => advanceYear(), 500);
        return () => clearTimeout(timeoutId);
    }
  }, [gameState, currentEvent, advanceYear]);


  const startGame = () => {
    setCharacter(INITIAL_STATS);
    setLifeSummary([]);
    setCurrentEvent(null);
    setError(null);
    setGameState(GameState.Playing);
  };

  const renderContent = () => {
    switch (gameState) {
      case GameState.Start:
        return <StartScreen onStart={startGame} />;
      case GameState.Playing:
        return (
          <div className="w-full max-w-2xl mx-auto p-4 md:p-6">
            <CharacterStatsDisplay stats={character} lifeStage={getLifeStage(character.age)} />
            <div className="mt-8">
              {isLoading && <LoadingSpinner />}
              {error && <p className="text-red-400 text-center">{error}</p>}
              {!isLoading && currentEvent && <EventCard event={currentEvent} onChoice={handleChoice} />}
            </div>
          </div>
        );
      case GameState.GameOver:
        return <GameOverScreen stats={character} summary={lifeSummary} onRestart={startGame} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans">
      <ThreeDScene lifeStage={getLifeStage(character.age)} stats={character} />
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen">
         {renderContent()}
      </div>
    </div>
  );
};

export default App;

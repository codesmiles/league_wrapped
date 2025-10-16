
import React, { useState, useCallback } from 'react';
import { RecapData, View } from './types';
import { generateRecap } from './services/geminiService';
import LandingPage from './components/LandingPage';
import LoadingScreen from './components/LoadingScreen';
import RecapCard from './components/RecapCard';

const App: React.FC = () => {
  const [view, setView] = useState<View>(View.LANDING);
  const [summonerName, setSummonerName] = useState<string>('');
  const [cardData, setCardData] = useState<RecapData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (name: string) => {
    if (!name.trim()) {
      setError('Please enter a summoner name.');
      return;
    }
    setSummonerName(name);
    setError(null);
    setView(View.LOADING);
    setCardData(null);

    try {
      const data = await generateRecap(name);
      setCardData(data);
      setView(View.CARD);
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate recap. ${errorMessage}`);
      setView(View.LANDING);
    }
  }, []);

  const handleReset = useCallback(() => {
    setView(View.LANDING);
    setSummonerName('');
    setCardData(null);
    setError(null);
  }, []);

  const renderContent = () => {
    switch (view) {
      case View.LOADING:
        return <LoadingScreen summonerName={summonerName} />;
      case View.CARD:
        return cardData && <RecapCard data={cardData} summonerName={summonerName} onReset={handleReset} />;
      case View.LANDING:
      default:
        return <LandingPage onGenerate={handleGenerate} initialName={summonerName} error={error} />;
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white flex flex-col items-center justify-center p-4 transition-all duration-500">
      <div className="w-full max-w-md mx-auto">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;

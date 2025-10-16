
import React, { useState, useEffect } from 'react';

const loadingMessages = [
  "Analyzing your epic plays...",
  "Calculating KDA ratios...",
  "Consulting the Rift Scuttler...",
  "Polishing your highlight reel...",
  "Summoning the data spirits...",
  "Avoiding Teemo's mushrooms...",
  "Compiling your legend...",
];

interface LoadingScreenProps {
  summonerName: string;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ summonerName }) => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center animate-fade-in">
      <div className="w-16 h-16 border-4 border-t-cyan-400 border-gray-600 rounded-full animate-spin"></div>
      <h2 className="mt-8 text-3xl font-orbitron font-bold text-white">
        Forging card for <span className="text-cyan-400">{summonerName}</span>
      </h2>
      <p className="mt-4 text-lg text-gray-400 transition-opacity duration-500">
        {loadingMessages[messageIndex]}
      </p>
    </div>
  );
};

export default LoadingScreen;

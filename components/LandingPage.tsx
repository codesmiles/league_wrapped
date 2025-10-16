
import React, { useState } from 'react';

interface LandingPageProps {
  onGenerate: (name: string) => void;
  initialName: string;
  error: string | null;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGenerate, initialName, error }) => {
  const [name, setName] = useState(initialName || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(name);
  };

  return (
    <div className="text-center animate-fade-in">
      <h1 className="text-5xl md:text-6xl font-orbitron font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(0,255,255,0.7)]">
        RECAP/{new Date().getFullYear()}
      </h1>
      <p className="mt-4 text-lg text-gray-300">
        Generate your epic year-in-review card.
      </p>

      <form onSubmit={handleSubmit} className="mt-10">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter Your Summoner Name"
          className="w-full px-5 py-4 text-center bg-gray-800 border-2 border-cyan-500 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-cyan-500/50 focus:border-cyan-400 transition-all duration-300 font-orbitron text-lg"
        />
        {error && (
            <p className="mt-3 text-red-400 animate-shake">{error}</p>
        )}
        <button
          type="submit"
          disabled={!name}
          className="w-full mt-6 px-6 py-4 bg-cyan-500 text-gray-900 font-bold font-orbitron text-xl rounded-lg hover:bg-cyan-400 transition-all duration-300 transform hover:scale-105 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:scale-100 shadow-[0_0_20px_rgba(0,255,255,0.5)]"
        >
          GENERATE
        </button>
      </form>
    </div>
  );
};

export default LandingPage;

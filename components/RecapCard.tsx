
import React, { useRef } from 'react';
import { RecapData } from '../types';
import ShareIcon from './icons/ShareIcon';
import RetryIcon from './icons/RetryIcon';

interface RecapCardProps {
  data: RecapData;
  summonerName: string;
  onReset: () => void;
}

const RecapCard: React.FC<RecapCardProps> = ({ data, summonerName, onReset }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleShare = async () => {
    // This is a simplified share functionality. In a real app, you might use a library
    // like html2canvas to convert the div to an image for sharing/downloading.
    if (navigator.share) {
      navigator.share({
        title: `${summonerName}'s Year in Review`,
        text: `Check out my gaming recap for 2024! My playstyle is '${data.playstyle}'.`,
        url: window.location.href,
      }).catch((error) => console.log('Error sharing:', error));
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(`Check out ${summonerName}'s gaming recap for 2024! Playstyle: ${data.playstyle}.`);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="flex flex-col items-center animate-fade-in-up">
      <div 
        ref={cardRef} 
        className="relative w-full max-w-sm aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/20 border-2 border-cyan-500/30"
      >
        <img src={data.imageUrl} alt="Generated recap art" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

        <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-cyan-300 font-orbitron">{data.playstyle}</h2>
          <h1 className="text-4xl font-bold font-orbitron mt-1 drop-shadow-lg">{summonerName}</h1>
          <p className="text-2xl mt-4 font-bold text-cyan-400 drop-shadow-md font-orbitron">{data.title}</p>
          
          <div className="mt-6 p-4 bg-black/50 backdrop-blur-sm rounded-lg border border-white/10">
             <p className="font-semibold text-lg text-gray-200">{data.topStat}</p>
             <p className="mt-2 text-gray-300 text-sm leading-relaxed">{data.summary}</p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center gap-4 w-full max-w-sm">
        <button
          onClick={handleShare}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-cyan-500 text-gray-900 font-bold font-orbitron text-lg rounded-lg hover:bg-cyan-400 transition-all duration-300 transform hover:scale-105"
        >
          <ShareIcon />
          SHARE
        </button>
        <button
          onClick={onReset}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-700 text-white font-bold font-orbitron text-lg rounded-lg hover:bg-gray-600 transition-all duration-300 transform hover:scale-105"
        >
          <RetryIcon />
          NEW
        </button>
      </div>
    </div>
  );
};

export default RecapCard;

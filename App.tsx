
import React, { useState, useEffect } from 'react';
import { Country, GameState, ChefAvatar, UserProgress } from './types';
import { COUNTRIES } from './constants';
import CountryCard from './components/CountryCard';
import Kitchen from './components/Kitchen';
import CharacterCreator from './components/CharacterCreator';
import ChefAvatarView from './components/ChefAvatarView';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('LOBBY');
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [progress, setProgress] = useState<UserProgress>({
    points: 0,
    level: 1,
    gems: 0,
    unlockedRecipesCount: 5
  });
  const [avatar, setAvatar] = useState<ChefAvatar>({
    hairStyle: 'Short Buzz',
    hairColor: '#4A3728',
    outfit: 'Executive Chef Coat',
    accessory: 'None'
  });
  const [showLevelUp, setShowLevelUp] = useState(false);

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    setGameState('KITCHEN');
  };

  const handleFinishCooking = (pointsAwarded: number) => {
    setProgress(prev => {
      const newPoints = prev.points + pointsAwarded;
      const newLevel = Math.floor(newPoints / 100) + 1;
      
      if (newLevel > prev.level) {
        setShowLevelUp(true);
        setTimeout(() => setShowLevelUp(false), 4000);
        return {
          ...prev,
          points: newPoints,
          level: newLevel,
          gems: prev.gems + 1,
          unlockedRecipesCount: prev.unlockedRecipesCount + 1
        };
      }
      
      return { ...prev, points: newPoints };
    });
    setGameState('SERVING');
  };

  const resetGame = () => {
    setSelectedCountry(null);
    setGameState('LOBBY');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-slate-200">
      {/* Level Up Notification */}
      {showLevelUp && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] animate-bounce">
          <div className="bg-yellow-500 text-slate-900 px-8 py-4 rounded-full font-black text-2xl shadow-2xl border-4 border-white flex items-center gap-4">
            <span>🎉 LEVEL UP! Level {progress.level}</span>
            <span className="bg-white/40 px-3 py-1 rounded-full text-sm">+1 Gem 💎</span>
          </div>
        </div>
      )}

      {/* Navigation Header */}
      <nav className="p-4 md:p-6 flex items-center justify-between border-b border-slate-800 backdrop-blur-md sticky top-0 z-50 bg-slate-950/50">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={resetGame}
        >
          <div className="p-2 bg-orange-500 rounded-lg group-hover:rotate-12 transition-transform">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <span className="text-xl font-serif font-bold tracking-tight text-white hidden sm:inline">Global Gourmet</span>
        </div>

        {/* User Stats */}
        <div className="flex items-center gap-6 bg-slate-900/50 px-4 py-2 rounded-2xl border border-slate-800">
          <div className="flex items-center gap-2">
            <ChefAvatarView avatar={avatar} size="sm" />
            <div className="hidden md:block">
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Level {progress.level}</p>
              <div className="h-1.5 w-24 bg-slate-800 rounded-full overflow-hidden mt-0.5">
                <div className="h-full bg-orange-500 transition-all duration-1000" style={{ width: `${progress.points % 100}%` }}></div>
              </div>
            </div>
          </div>
          <div className="flex gap-4 border-l border-slate-800 pl-4">
            <div className="text-center">
              <p className="text-[10px] text-slate-500 font-bold">POINTS</p>
              <p className="text-sm font-bold text-orange-400">{progress.points}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-slate-500 font-bold">GEMS</p>
              <p className="text-sm font-bold text-cyan-400">💎 {progress.gems}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
           <button 
             onClick={() => setGameState('CUSTOMIZE')}
             className="hidden sm:block px-4 py-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
           >
             Customize
           </button>
           <button 
             onClick={resetGame}
             className="px-4 py-2 text-sm font-semibold bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
           >
             Exit
           </button>
        </div>
      </nav>

      <main className="flex-1 overflow-y-auto">
        {gameState === 'LOBBY' && (
          <div className="max-w-7xl mx-auto px-6 py-12 text-center">
            <div className="max-w-3xl mx-auto mb-16 animate-fade-in">
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
                Master the Art of <span className="text-orange-500">World Cuisine</span>
              </h1>
              <p className="text-lg text-slate-400 mb-10">
                You have {progress.unlockedRecipesCount} recipes available across 5 countries. 
                Cook more to level up and unlock secret gourmet dishes!
              </p>
              <div className="flex justify-center gap-4">
                <button 
                  onClick={() => setGameState('SELECT_COUNTRY')}
                  className="px-10 py-5 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-black text-xl shadow-2xl shadow-orange-500/20 transition-all hover:scale-105 active:scale-95"
                >
                  START COOKING
                </button>
                <button 
                  onClick={() => setGameState('CUSTOMIZE')}
                  className="px-10 py-5 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-black text-xl border border-slate-700 transition-all active:scale-95"
                >
                  AVATAR
                </button>
              </div>
            </div>

            <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-12 border-t border-slate-800 pt-16">
               <div className="text-center md:text-left">
                  <h3 className="text-xl font-bold mb-2">Powered by Gemini AI</h3>
                  <p className="text-slate-400 text-sm max-w-sm">Every recipe is dynamically generated based on regional authenticity and your current level.</p>
               </div>
               <div className="text-center md:text-left">
                  <p className="text-slate-200 font-bold">{1248 + progress.points} Chefs Online</p>
                  <p className="text-slate-500 text-sm">Join the global kitchen now.</p>
               </div>
            </div>
          </div>
        )}

        {gameState === 'CUSTOMIZE' && (
          <CharacterCreator 
            avatar={avatar} 
            onUpdate={setAvatar} 
            onSave={() => setGameState('LOBBY')} 
          />
        )}

        {gameState === 'SELECT_COUNTRY' && (
          <div className="max-w-7xl mx-auto px-6 py-12">
            <h2 className="text-4xl font-serif font-bold text-white mb-10 text-center">Select Your Kitchen</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {COUNTRIES.map((country) => (
                <CountryCard 
                  key={country.id} 
                  country={country} 
                  onSelect={handleCountrySelect} 
                />
              ))}
            </div>
          </div>
        )}

        {gameState === 'KITCHEN' && selectedCountry && (
          <Kitchen 
            country={selectedCountry} 
            avatar={avatar}
            onFinish={handleFinishCooking}
            onExit={resetGame}
          />
        )}

        {gameState === 'SERVING' && selectedCountry && (
          <div className="flex flex-col items-center justify-center min-h-[80vh] text-center p-6 animate-in fade-in zoom-in duration-500">
            <div className="mb-8 relative">
              <div className="absolute inset-0 bg-orange-500 blur-[80px] opacity-20 rounded-full animate-pulse"></div>
              <span className="text-9xl block relative z-10">🍽️</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Masterpiece Served!</h2>
            <p className="text-xl text-slate-400 mb-4 max-w-lg">
              Excellent work, Chef! You earned +50 EXP and contributed to your culinary career.
            </p>
            <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-4 mb-8">
               <p className="text-orange-400 font-bold">+50 Points Awarded</p>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => setGameState('SELECT_COUNTRY')}
                className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-bold transition-all shadow-xl shadow-orange-500/20 active:scale-95"
              >
                Cook Another Dish
              </button>
              <button 
                onClick={resetGame}
                className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-2xl font-bold transition-all active:scale-95"
              >
                Main Menu
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="p-8 border-t border-slate-800 text-center">
        <p className="text-slate-500 text-xs font-medium tracking-widest uppercase">
          &copy; 2024 Global Gourmet • Modern AI Culinary Experience
        </p>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}} />
    </div>
  );
};

export default App;

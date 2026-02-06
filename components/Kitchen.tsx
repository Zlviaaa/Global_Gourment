
import React, { useState, useEffect } from 'react';
import { Country, Recipe, ChefAvatar } from '../types';
import { generateRecipe } from '../services/geminiService';
import ChefAvatarView from './ChefAvatarView';

interface KitchenProps {
  country: Country;
  avatar: ChefAvatar;
  onFinish: (points: number) => void;
  onExit: () => void;
}

const Kitchen: React.FC<KitchenProps> = ({ country, avatar, onFinish, onExit }) => {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [completedIngredients, setCompletedIngredients] = useState<string[]>([]);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        const data = await generateRecipe(country.name, country.cuisine);
        setRecipe(data);
        setError(null);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [country]);

  const toggleIngredient = (name: string) => {
    setCompletedIngredients(prev => 
      prev.includes(name) ? prev.filter(i => i !== name) : [...prev, name]
    );
  };

  const nextStep = () => {
    if (!recipe) return;
    if (currentStep < recipe.steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onFinish(50);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
        <div className="relative h-24 w-24">
          <div className="absolute inset-0 border-4 border-orange-500/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center text-3xl">🍳</div>
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Entering {country.name} Kitchen...</h2>
          <p className="text-slate-400">Setting up the {country.cuisine} station for you.</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6">
        <div className="bg-red-500/10 p-6 rounded-2xl border border-red-500/50 max-w-md">
          <span className="text-4xl mb-4 block">🔌</span>
          <h2 className="text-xl font-bold text-white mb-2">Kitchen Disturbance</h2>
          <p className="text-slate-400 mb-6">{error}</p>
          <button 
            onClick={onExit}
            className="px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors font-medium"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (!recipe) return null;

  const allIngredientsChecked = completedIngredients.length === recipe.ingredients.length;

  return (
    <div className={`min-h-screen transition-colors duration-1000 ${country.decorations.bg} pb-20`}>
      <div className="max-w-6xl mx-auto p-4 md:p-8">
        
        {/* Dynamic Kitchen Theme Indicator */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 p-4 bg-slate-900/80 rounded-2xl border border-slate-800 backdrop-blur-xl">
           <div className="flex items-center gap-4">
              <ChefAvatarView avatar={avatar} size="sm" />
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">Now Cooking</p>
                <p className="text-sm font-medium text-white">{recipe.name}</p>
              </div>
           </div>
           <div className="flex items-center gap-4 text-xs text-slate-400 border-l border-slate-700 pl-4">
             <div className="flex flex-col items-end">
                <span className="flex items-center gap-1">🎵 BGM: {country.decorations.musicTheme}</span>
                <span className="text-[10px] text-slate-600">Ambient Studio Mastering Enabled</span>
             </div>
             <div className="h-6 w-1 bg-slate-700 mx-2"></div>
             <div className="flex gap-1">
               <div className="w-1 h-3 bg-green-500 animate-pulse"></div>
               <div className="w-1 h-5 bg-green-500 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
               <div className="w-1 h-2 bg-green-500 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
             </div>
           </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Panel: Recipe Info & Ingredients */}
          <div className="w-full lg:w-1/3 space-y-6">
            <div className={`bg-slate-900/50 border ${country.decorations.accent} rounded-2xl p-6 backdrop-blur-md relative overflow-hidden`}>
              {/* Pattern Overlay */}
              <div className="absolute inset-0 opacity-5 pointer-events-none select-none text-[200px] leading-none -top-10 -left-10">
                 {country.flag}
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{country.flag}</span>
                  <h2 className="text-2xl font-serif font-bold text-white leading-tight">{recipe.name}</h2>
                </div>
                <p className="text-slate-400 text-sm mb-4 leading-relaxed">{recipe.description}</p>
                
                <div className="flex gap-4 text-xs font-semibold">
                  <div className="px-3 py-1 bg-slate-800 rounded-full text-slate-300 flex items-center gap-1">⏱️ {recipe.cookingTime}</div>
                  <div className={`px-3 py-1 rounded-full flex items-center gap-1 ${
                    recipe.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                    recipe.difficulty === 'Medium' ? 'bg-orange-500/20 text-orange-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>🔥 {recipe.difficulty}</div>
                </div>
              </div>
            </div>

            <div className={`bg-slate-900/50 border ${country.decorations.accent} rounded-2xl p-6 backdrop-blur-md`}>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-500" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
                </svg>
                Ingredients Checklist
              </h3>
              <div className="space-y-2">
                {recipe.ingredients.map((ing, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => toggleIngredient(ing.name)}
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      completedIngredients.includes(ing.name) 
                        ? 'bg-slate-800/80 border-slate-700 opacity-50' 
                        : 'bg-slate-800/30 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <span className="text-xl">{ing.icon}</span>
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${completedIngredients.includes(ing.name) ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                        {ing.name}
                      </p>
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">{ing.amount}</p>
                    </div>
                    {completedIngredients.includes(ing.name) && (
                      <div className="h-5 w-5 bg-green-500 rounded-full flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Cooking Steps */}
          <div className="w-full lg:w-2/3">
            <div className={`bg-slate-950 border-2 ${country.decorations.accent} rounded-[2rem] p-8 md:p-12 relative overflow-hidden min-h-[550px] flex flex-col shadow-2xl`}>
              
              {/* Animated Floating Elements Based on Country */}
              <div className="absolute top-10 right-10 opacity-10 animate-pulse pointer-events-none grayscale">
                <span className="text-[140px]">{country.flag}</span>
              </div>

              {/* Step Progress */}
              <div className="flex items-center justify-between mb-12 z-10">
                <div className="flex gap-2">
                  {recipe.steps.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        i < currentStep ? 'w-10 bg-green-500' : 
                        i === currentStep ? 'w-16 bg-orange-500 shadow-lg shadow-orange-500/50' : 'w-4 bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-[0.2em]">Sequence</p>
                  <p className="text-sm font-bold text-white">{currentStep + 1} / {recipe.steps.length}</p>
                </div>
              </div>

              {/* Instruction Body */}
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8 z-10">
                 <div className="relative">
                    <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full scale-150"></div>
                    <div className="text-7xl animate-bounce relative">
                      {currentStep === 0 ? '🔪' : currentStep === recipe.steps.length - 1 ? '👨‍🍳' : '🔥'}
                    </div>
                 </div>
                 <h3 className="text-3xl md:text-4xl font-serif font-bold text-white max-w-2xl leading-relaxed animate-fade-in">
                   {recipe.steps[currentStep]}
                 </h3>
                 {!allIngredientsChecked && currentStep === 0 && (
                   <div className="mt-4 p-4 bg-orange-500/10 border border-orange-500/20 rounded-2xl max-w-md animate-pulse">
                     <p className="text-orange-400 text-sm font-medium">Chef's Note: Make sure your ingredients are prepped!</p>
                   </div>
                 )}
              </div>

              {/* Controls */}
              <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 z-10">
                <button 
                  onClick={() => currentStep > 0 && setCurrentStep(prev => prev - 1)}
                  className={`flex items-center gap-2 px-8 py-4 rounded-2xl transition-all font-bold ${
                    currentStep === 0 ? 'opacity-0 pointer-events-none' : 'bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800'
                  }`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </button>

                <button 
                  onClick={nextStep}
                  disabled={!allIngredientsChecked}
                  className={`group relative flex items-center justify-center gap-3 px-14 py-5 rounded-2xl font-black text-lg transition-all transform active:scale-95 overflow-hidden ${
                    allIngredientsChecked 
                      ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-2xl shadow-orange-500/40' 
                      : 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700'
                  }`}
                >
                  <span className="relative z-10">{currentStep === recipe.steps.length - 1 ? 'SERVE MASTERPIECE' : 'EXECUTE STEP'}</span>
                  {allIngredientsChecked && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
                  )}
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Fact Banner */}
              <div className="mt-12 p-6 bg-slate-900/60 rounded-2xl border border-slate-800/80 z-10 backdrop-blur-sm">
                 <p className="text-[10px] text-slate-500 uppercase font-black tracking-[0.3em] mb-2">Culinary Heritage</p>
                 <p className="text-sm text-slate-300 italic font-medium">"{recipe.trivia}"</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 1.5s infinite;
        }
      `}} />
    </div>
  );
};

export default Kitchen;

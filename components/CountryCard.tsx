
import React from 'react';
import { Country } from '../types';

interface CountryCardProps {
  country: Country;
  onSelect: (country: Country) => void;
}

const CountryCard: React.FC<CountryCardProps> = ({ country, onSelect }) => {
  return (
    <div 
      onClick={() => onSelect(country)}
      className="group relative h-[400px] w-full cursor-pointer overflow-hidden rounded-2xl border border-slate-700 transition-all hover:scale-105 hover:border-slate-500 hover:shadow-2xl hover:shadow-orange-500/20"
    >
      <img 
        src={country.image} 
        alt={country.name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent"></div>
      
      <div className="absolute bottom-0 p-6 text-left">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-3xl">{country.flag}</span>
          <h3 className="text-2xl font-bold text-white">{country.name}</h3>
        </div>
        <p className="text-sm text-slate-300 mb-2 font-medium uppercase tracking-wider">{country.cuisine}</p>
        <p className="text-xs text-slate-400 line-clamp-2">{country.description}</p>
        
        <button className="mt-4 flex items-center gap-2 text-sm font-semibold text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity">
          Start Cooking 
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CountryCard;

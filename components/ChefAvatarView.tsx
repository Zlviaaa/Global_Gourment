
import React from 'react';
import { ChefAvatar } from '../types';

interface ChefAvatarViewProps {
  avatar: ChefAvatar;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const ChefAvatarView: React.FC<ChefAvatarViewProps> = ({ avatar, size = 'md' }) => {
  const sizeClasses = {
    sm: 'h-12 w-12 text-xl',
    md: 'h-24 w-24 text-3xl',
    lg: 'h-40 w-40 text-5xl',
    xl: 'h-64 w-64 text-7xl'
  };

  // Simplified SVG-based Avatar
  return (
    <div className={`${sizeClasses[size]} relative rounded-full border-4 border-slate-700 bg-slate-800 flex items-center justify-center overflow-hidden shadow-inner`}>
      {/* Background Outfit Color */}
      <div 
        className="absolute bottom-0 w-full h-1/2 opacity-80" 
        style={{ backgroundColor: avatar.outfit.includes('Black') ? '#1a1a1a' : avatar.outfit.includes('Apron') ? '#f3f4f6' : '#2563eb' }}
      ></div>
      
      {/* Hair (using emoji for simplicity in this version, or abstract shapes) */}
      <div 
        className="absolute top-4 z-20"
        style={{ color: avatar.hairColor }}
      >
        {avatar.hairStyle === 'Toque Blanche' ? '👨‍🍳' : '👨'}
      </div>

      {/* Accessories */}
      {avatar.accessory === 'Glasses' && (
        <div className="absolute top-10 z-30 text-xs opacity-80">👓</div>
      )}
      {avatar.accessory === 'Headphones' && (
        <div className="absolute top-8 z-30 text-xl">🎧</div>
      )}

      {/* Outfit Badge */}
      <div className="absolute bottom-2 z-10 text-[8px] font-bold text-white uppercase tracking-tighter bg-orange-500 px-1 rounded">
        CHEF
      </div>
    </div>
  );
};

export default ChefAvatarView;

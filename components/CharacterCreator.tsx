
import React from 'react';
import { ChefAvatar } from '../types';
import { AVATAR_OPTIONS } from '../constants';
import ChefAvatarView from './ChefAvatarView';

interface CharacterCreatorProps {
  avatar: ChefAvatar;
  onUpdate: (avatar: ChefAvatar) => void;
  onSave: () => void;
}

const CharacterCreator: React.FC<CharacterCreatorProps> = ({ avatar, onUpdate, onSave }) => {
  const updateField = (field: keyof ChefAvatar, value: string) => {
    onUpdate({ ...avatar, [field]: value });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-12 animate-fade-in">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif font-bold text-white mb-2">Chef Identity</h2>
        <p className="text-slate-400">Craft your persona before entering the global stage.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1 flex justify-center">
          <ChefAvatarView avatar={avatar} size="xl" />
        </div>

        <div className="flex-1 w-full space-y-6">
          {/* Hair Style */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Hair Style</label>
            <div className="flex flex-wrap gap-2">
              {AVATAR_OPTIONS.hairStyles.map(style => (
                <button
                  key={style}
                  onClick={() => updateField('hairStyle', style)}
                  className={`px-4 py-2 rounded-xl text-sm transition-all border ${
                    avatar.hairStyle === style ? 'bg-orange-500 border-orange-400 text-white' : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          {/* Hair Color */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Hair Color</label>
            <div className="flex gap-4">
              {AVATAR_OPTIONS.hairColors.map(color => (
                <button
                  key={color}
                  onClick={() => updateField('hairColor', color)}
                  className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-110 ${
                    avatar.hairColor === color ? 'border-white scale-125' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Outfit */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Chef Uniform</label>
            <select 
              value={avatar.outfit}
              onChange={(e) => updateField('outfit', e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-orange-500 transition-colors"
            >
              {AVATAR_OPTIONS.outfits.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>

          {/* Accessory */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Accessories</label>
            <div className="grid grid-cols-2 gap-3">
              {AVATAR_OPTIONS.accessories.map(acc => (
                <button
                  key={acc}
                  onClick={() => updateField('accessory', acc)}
                  className={`px-4 py-3 rounded-xl text-sm transition-all border ${
                    avatar.accessory === acc ? 'bg-slate-700 border-orange-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-300'
                  }`}
                >
                  {acc}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={onSave}
            className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-bold shadow-lg shadow-orange-500/20 transition-all mt-6"
          >
            Ready to Cook
          </button>
        </div>
      </div>
    </div>
  );
};

export default CharacterCreator;

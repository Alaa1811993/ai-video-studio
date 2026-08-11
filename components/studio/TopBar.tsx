// src/components/studio/TopBar.tsx
import React from 'react';

interface TopBarProps {
  projectTitle: string;
  credits: number;
}

export const TopBar: React.FC<TopBarProps> = ({ projectTitle, credits }) => {
  return (
    <header className="flex h-16 items-center justify-between border-b border-white/10 bg-[#08090d] px-6">
      <div className="flex items-center gap-8">
        <h1 className="text-xl font-extrabold tracking-wider">
          Vision<span className="text-violet-500">AI</span>
        </h1>
        <span className="text-sm text-gray-400 font-medium">{projectTitle}</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-gray-200">
          <span>⚡</span>
          <span>{credits.toLocaleString()} credits</span>
        </div>

        <button className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600 font-semibold text-white shadow-lg transition hover:bg-violet-500">
          A
        </button>
      </div>
    </header>
  );
};
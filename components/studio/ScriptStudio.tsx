// src/components/studio/ScriptStudio.tsx
import React from 'react';

interface ScriptStudioProps {
  script: string;
  setScript: (value: string) => void;
  onGenerate: () => void;
  isProcessing: boolean;
}

export const ScriptStudio: React.FC<ScriptStudioProps> = ({
  script,
  setScript,
  onGenerate,
  isProcessing,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight">Script Studio</h2>
        <p className="mt-1 text-sm text-gray-400">
          Draft your narrative. Our AI will break it down into shot-by-shot storyboard prompts.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f15] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-white/[0.02]">
          <span className="text-sm font-semibold text-gray-300">Editor</span>
          <button
            type="button"
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-violet-300 transition hover:bg-white/10"
          >
            ✨ Auto-enhance
          </button>
        </div>

        <textarea
          value={script}
          onChange={(e) => setScript(e.target.value)}
          placeholder={`Enter your narrative script here...\n\nExample:\nDr. Aris steps out into the neon-drenched courtyard of New Kyoto.\nRain reflects the holographic billboards overhead.\nHe pulls up his collar and glances at the glowing tracker on his wrist.`}
          className="min-h-[320px] w-full resize-none bg-transparent p-6 text-base leading-relaxed text-gray-100 outline-none placeholder:text-gray-600"
        />

        <div className="flex items-center justify-between border-t border-white/10 px-6 py-4 bg-white/[0.02]">
          <span className="text-xs text-gray-500">{script.length} characters</span>

          <button
            onClick={onGenerate}
            disabled={isProcessing || !script.trim()}
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-violet-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing ? 'Analyzing Script...' : 'Generate Storyboard →'}
          </button>
        </div>
      </div>
    </div>
  );
};
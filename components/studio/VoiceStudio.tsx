// src/components/studio/VoiceStudio.tsx
import React from 'react';
import { Scene } from '@/types/studio';

interface VoiceStudioProps {
  scenes: Scene[];
}

export const VoiceStudio: React.FC<VoiceStudioProps> = ({ scenes }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-extrabold">Voice Studio</h2>
        <p className="mt-1 text-sm text-gray-400">
          Configure voice actors and synthesize high-fidelity narration for every scene.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#0d0f15] p-6 space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
              Voice Model
            </label>
            <select className="mt-2 w-full rounded-xl border border-white/10 bg-[#151722] p-3 text-sm text-gray-200 outline-none focus:border-violet-500">
              <option>Adam — Cinematic Narrator (Male)</option>
              <option>Rachel — Professional (Female)</option>
              <option>Dom — Deep & Dramatic (Male)</option>
              <option>Bella — Conversational (Female)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
              Pacing & Emotion
            </label>
            <select className="mt-2 w-full rounded-xl border border-white/10 bg-[#151722] p-3 text-sm text-gray-200 outline-none focus:border-violet-500">
              <option>Dramatic / Storytelling</option>
              <option>Fast / Energetic</option>
              <option>Calm / Informative</option>
            </select>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 space-y-4">
          <h3 className="text-sm font-semibold text-gray-300">Scene Narrations</h3>
          {scenes.length === 0 ? (
            <p className="text-xs text-gray-500 italic">No scenes available to synthesize.</p>
          ) : (
            scenes.map((scene) => (
              <div key={scene.id} className="flex items-center justify-between rounded-xl border border-white/5 bg-[#151722] p-4">
                <div className="max-w-xl">
                  <span className="text-xs font-bold text-violet-400">Scene {scene.sceneNumber}</span>
                  <p className="text-xs text-gray-300 mt-1">{scene.narration}</p>
                </div>
                <button className="rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-500">
                  Synthesize Audio
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
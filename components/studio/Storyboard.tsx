'use client';

import React, { useState } from 'react';
import { Scene } from '@/types/studio';
import { Loader2, Sparkles, Film } from 'lucide-react';

interface StoryboardProps {
  scenes?: Scene[];
  onGenerateImage?: (sceneId: string, prompt: string) => void;
}

export function Storyboard({ scenes = [], onGenerateImage }: StoryboardProps) {
  const [loadingMap, setLoadingMap] = useState<Record<string, boolean>>({});

  const handleRender = async (sceneId: string, visualPrompt: string) => {
    setLoadingMap((prev) => ({ ...prev, [sceneId]: true }));
    try {
      if (onGenerateImage) {
        await onGenerateImage(sceneId, visualPrompt);
      }
    } finally {
      setLoadingMap((prev) => ({ ...prev, [sceneId]: false }));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Storyboard</h1>
        <p className="mt-1 text-sm text-gray-400">
          Review generated scenes, refine visual prompts, and render keyframe images.
        </p>
      </div>

      {!scenes || scenes.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#11131a]/50 p-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400 mb-4">
            <Film size={24} />
          </div>
          <h3 className="text-base font-semibold text-white">No scenes generated yet</h3>
          <p className="mt-1 max-w-sm text-xs text-gray-400">
            Head over to the <strong className="text-violet-400">Script</strong> tab, write your script, and generate scenes to populate your storyboard.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {scenes.map((scene) => (
            <div
              key={scene.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#11131a]"
            >
              {/* Image Container with Badge */}
              <div className="relative aspect-video overflow-hidden bg-black/40">
                <span className="absolute left-3 top-3 z-10 rounded-md bg-black/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  Scene {scene.sceneNumber}
                </span>

                {scene.imageUrl ? (
                  <img
                    src={scene.imageUrl}
                    alt={`Scene ${scene.sceneNumber}`}
                    className="h-full w-full object-cover transition-all duration-300 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-gray-500">
                    <Sparkles size={24} className="animate-pulse text-violet-400" />
                    <span className="text-xs">No keyframe rendered yet</span>
                  </div>
                )}
              </div>

              {/* Content Details */}
              <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                <div className="space-y-3">
                  <div>
                    <h4 className="mb-1 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Narration
                    </h4>
                    <p className="text-xs leading-relaxed text-gray-300">
                      {scene.narration || 'No narration provided.'}
                    </p>
                  </div>

                  <div>
                    <h4 className="mb-1 text-[10px] font-bold uppercase tracking-wider text-violet-400">
                      Visual Prompt
                    </h4>
                    <p className="text-xs italic text-gray-400">
                      {scene.visualPrompt || 'Cinematic shot, highly detailed...'}
                    </p>
                  </div>
                </div>

                {/* Render Button */}
                <button
                  onClick={() => handleRender(scene.id, scene.visualPrompt)}
                  disabled={loadingMap[scene.id]}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-white/5 bg-[#1a1d26] py-3 text-xs font-medium text-gray-200 transition hover:bg-[#222634] disabled:opacity-50"
                >
                  {loadingMap[scene.id] ? (
                    <>
                      <Loader2 size={14} className="animate-spin text-violet-400" />
                      Rendering AI Keyframe...
                    </>
                  ) : (
                    'Render Scene Image'
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
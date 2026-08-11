// src/components/studio/VideoStudio.tsx
import React from 'react';
import { Scene } from '@/types/studio';

interface VideoStudioProps {
  scenes: Scene[];
}

export const VideoStudio: React.FC<VideoStudioProps> = ({ scenes }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-extrabold">Video Studio</h2>
        <p className="mt-1 text-sm text-gray-400">
          Preview sequence timeline and render final MP4 compilation.
        </p>
      </div>

      <div className="flex aspect-video w-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-black p-8 text-center shadow-2xl">
        <div className="rounded-full bg-violet-600/10 p-6 text-5xl">🎬</div>
        <h3 className="mt-4 text-lg font-bold text-gray-200">Video Canvas Ready</h3>
        <p className="mt-1 text-xs text-gray-500 max-w-md">
          Once your images and audio streams are synthesized, click below to encode all scenes into a final video timeline.
        </p>
        <button className="mt-6 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-violet-500">
          Render Full Video (.mp4)
        </button>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#0d0f15] p-5">
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Sequence Timeline ({scenes.length} Scenes)
        </label>
        <div className="mt-3 flex h-20 gap-3 overflow-x-auto pb-2">
          {scenes.length === 0 ? (
            <div className="flex w-full items-center justify-center text-xs text-gray-600">
              Timeline empty
            </div>
          ) : (
            scenes.map((scene) => (
              <div
                key={scene.id}
                className="flex min-w-[140px] flex-col items-center justify-center rounded-lg border border-white/10 bg-[#151722] p-2 text-center"
              >
                <span className="text-xs font-bold text-gray-300">Scene {scene.sceneNumber}</span>
                <span className="text-[10px] text-gray-500">{scene.durationInSeconds}s</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
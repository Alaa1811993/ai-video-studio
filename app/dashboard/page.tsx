'use client';

import React, { useState, useEffect } from 'react';
import { Scene, ActiveTab } from '@/types/studio';
import { TopBar } from '@/components/studio/TopBar';
import { Sidebar } from '@/components/studio/Sidebar';
import { ScriptStudio } from '@/components/studio/ScriptStudio';
import { Storyboard } from '@/components/studio/Storyboard';
import { VoiceStudio } from '@/components/studio/VoiceStudio';
import { VideoStudio } from '@/components/studio/VideoStudio';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('script');
  const [script, setScript] = useState<string>('');
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // Load saved state on mount (with strict 'undefined' string guards)
  useEffect(() => {
    const savedScript = localStorage.getItem('visionai_script');
    const savedScenes = localStorage.getItem('visionai_scenes');

    if (savedScript && savedScript !== 'undefined') {
      setScript(savedScript);
    }

    if (savedScenes && savedScenes !== 'undefined') {
      try {
        setScenes(JSON.parse(savedScenes));
      } catch (e) {
        console.error('Error parsing stored scenes:', e);
        localStorage.removeItem('visionai_scenes');
      }
    }
  }, []);

  // Save state changes to LocalStorage
  useEffect(() => {
    if (script) {
      localStorage.setItem('visionai_script', script);
    }
    if (scenes && scenes.length > 0) {
      localStorage.setItem('visionai_scenes', JSON.stringify(scenes));
    }
  }, [script, scenes]);

  // Handle generating scenes from script
  const handleGenerateStoryboard = async () => {
    if (!script.trim()) return;

    setIsProcessing(true);
    try {
      const response = await fetch('/api/generate-scenes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ script }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate scenes.');
      }

      setScenes(data.scenes || []);
      setActiveTab('storyboard');
    } catch (error: any) {
      console.error('Storyboard generation error:', error);
      alert(error.message || 'An error occurred while generating scenes.');
    } finally {
      setIsProcessing(false);
    }
  };

  // Handle generating individual AI scene keyframes
  const handleGenerateImage = async (sceneId: string, visualPrompt: string) => {
    try {
      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: visualPrompt }),
      });

      const data = await res.json();

      if (data.imageUrl) {
        setScenes((prev) =>
          prev.map((sc) =>
            sc.id === sceneId ? { ...sc, imageUrl: data.imageUrl } : sc
          )
        );
      }
    } catch (err) {
      console.error('Failed to render keyframe image:', err);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#08090d] text-gray-100 antialiased">
      <TopBar projectTitle="Untitled Sci-Fi Short" credits={1000} />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 overflow-y-auto">
          {/* Studio Workspace Header Tabs */}
          <div className="flex border-b border-white/10 bg-[#08090d] px-6">
            {(['script', 'storyboard', 'voice', 'video'] as ActiveTab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`border-b-2 px-6 py-4 text-xs font-bold uppercase tracking-wider transition ${
                  activeTab === tab
                    ? 'border-violet-500 text-violet-400'
                    : 'border-transparent text-gray-500 hover:text-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Dynamic Tab Workspace Content */}
          <div className="mx-auto max-w-6xl p-8">
            {activeTab === 'script' && (
              <ScriptStudio
                script={script}
                setScript={setScript}
                onGenerate={handleGenerateStoryboard}
                isProcessing={isProcessing}
              />
            )}

            {activeTab === 'storyboard' && (
              <Storyboard scenes={scenes} onGenerateImage={handleGenerateImage} />
            )}

            {activeTab === 'voice' && <VoiceStudio scenes={scenes} />}

            {activeTab === 'video' && <VideoStudio scenes={scenes} />}
          </div>
        </main>
      </div>
    </div>
  );
}
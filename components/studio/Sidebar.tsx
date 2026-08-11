'use client';

import React from 'react';
import { 
  LayoutDashboard, 
  FolderKanban, 
  FileText, 
  Image as ImageIcon, 
  Mic, 
  Film, 
  Users, 
  LayoutTemplate, 
  Settings, 
  Plus 
} from 'lucide-react';

export function Sidebar() {
  const mainNav = [
    { label: 'Dashboard', icon: LayoutDashboard, active: true },
    { label: 'Projects', icon: FolderKanban },
    { label: 'Scripts', icon: FileText },
    { label: 'Images', icon: ImageIcon },
    { label: 'Voices', icon: Mic },
    { label: 'Videos', icon: Film },
    { label: 'Characters', icon: Users },
  ];

  const secondaryNav = [
    { label: 'Templates', icon: LayoutTemplate },
    { label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 border-r border-white/10 bg-[#08090d] p-4 flex flex-col justify-between h-[calc(100vh-65px)]">
      <div className="space-y-6">
        {/* New Project Button */}
        <button className="w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-medium py-2.5 px-4 rounded-xl transition shadow-lg shadow-violet-600/20">
          <Plus size={18} />
          New Project
        </button>

        {/* Main Navigation */}
        <nav className="space-y-1">
          {mainNav.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  item.active
                    ? 'bg-violet-600/10 text-violet-400'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Divider */}
        <div className="border-t border-white/5 my-4" />

        {/* Secondary Navigation */}
        <nav className="space-y-1">
          {secondaryNav.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-gray-200 hover:bg-white/5 transition"
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Footer */}
      <div className="flex items-center gap-3 p-2 rounded-xl bg-white/5">
        <div className="w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center text-xs font-bold text-white">
          N
        </div>
        <div className="text-xs">
          <p className="font-medium text-white">Workspace</p>
          <p className="text-gray-500">Free Tier</p>
        </div>
      </div>
    </aside>
  );
}
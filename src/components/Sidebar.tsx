import React from 'react';
import { Folder, FileCode, AlertCircle, AlertTriangle, ChevronRight, Settings } from 'lucide-react';
import { REPAIR_PRESETS } from '../data/presets';
import { RepairPreset } from '../types';

interface SidebarProps {
  currentFilename: string;
  onSelectPreset: (preset: RepairPreset) => void;
  activePresetId?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentFilename,
  onSelectPreset,
  activePresetId,
}) => {
  return (
    <aside className="w-64 border-r border-slate-800 bg-slate-900 flex flex-col shrink-0 select-none hidden md:flex">
      {/* File Explorer Header */}
      <div className="p-4 flex items-center justify-between border-b border-slate-800/60">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
          File Explorer
        </span>
        <Settings className="w-4 h-4 text-slate-500 hover:text-slate-300 cursor-pointer transition-colors" />
      </div>

      {/* Repository Tree */}
      <div className="px-2 py-3 space-y-1 flex-1 overflow-y-auto font-mono text-xs">
        <div className="flex items-center space-x-2 p-1.5 rounded hover:bg-slate-800/50 text-slate-400">
          <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
          <Folder className="w-4 h-4 text-blue-400" />
          <span>src/</span>
        </div>

        {/* Tree Item presets */}
        {REPAIR_PRESETS.map((preset) => {
          const isActive = preset.filename === currentFilename || preset.id === activePresetId;
          const shortName = preset.filename.replace(/^src\//, '');

          return (
            <div
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className={`flex items-center space-x-2 p-2 rounded cursor-pointer text-xs ml-4 transition-all ${
                isActive
                  ? 'bg-blue-600/15 border border-blue-500/30 text-white font-medium'
                  : 'hover:bg-slate-800/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileCode className={`w-3.5 h-3.5 ${isActive ? 'text-blue-400' : 'text-slate-500'}`} />
              <span className="truncate">{shortName}</span>
              {isActive && <div className="w-2 h-2 bg-red-500 rounded-full ml-auto shrink-0" />}
            </div>
          );
        })}

        <div className="flex items-center space-x-2 p-1.5 rounded hover:bg-slate-800/50 text-slate-400 mt-2">
          <Settings className="w-3.5 h-3.5 text-slate-500" />
          <span>package.json</span>
        </div>
      </div>

      {/* Issues Detected & Firebase Status */}
      <div className="border-t border-slate-800 p-4 bg-slate-950/40 space-y-3">
        {/* Firebase Status Card */}
        <div className="p-2.5 rounded bg-blue-500/10 border border-blue-500/20 space-y-1">
          <div className="flex items-center justify-between text-xs text-blue-400 font-semibold">
            <span className="flex items-center">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-ping mr-2 shrink-0" />
              Firebase Connected
            </span>
            <span className="text-[10px] text-blue-300/80 font-mono">my-fix-engine</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-tight">
            Syncing user login timestamps & names to Firestore collection <code className="text-blue-300 font-mono font-bold">user_logins</code>.
          </p>
        </div>

        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center justify-between">
          <span>Issues Detected</span>
          <span className="px-1.5 py-0.2 bg-red-500/10 text-red-400 text-[10px] rounded border border-red-500/20 font-mono">
            2 Active
          </span>
        </div>
        <div className="space-y-2">
          <div className="p-2.5 rounded bg-red-500/5 border border-red-500/20 space-y-1.5">
            <div className="flex items-center text-xs text-red-400 font-medium">
              <AlertCircle className="w-3.5 h-3.5 mr-1.5 shrink-0" />
              <span className="truncate">TS2532: Object is possibly undefined</span>
            </div>
            <div className="h-1 bg-red-500/20 rounded-full w-full overflow-hidden">
              <div className="h-1 bg-red-500 rounded-full w-3/4 animate-pulse" />
            </div>
          </div>

          <div className="p-2.5 rounded bg-amber-500/5 border border-amber-500/20 space-y-1.5">
            <div className="flex items-center text-xs text-amber-400 font-medium">
              <AlertTriangle className="w-3.5 h-3.5 mr-1.5 shrink-0" />
              <span className="truncate">Linter: Edge Case Guard Required</span>
            </div>
            <div className="h-1 bg-amber-500/20 rounded-full w-full overflow-hidden">
              <div className="h-1 bg-amber-500 rounded-full w-2/5" />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

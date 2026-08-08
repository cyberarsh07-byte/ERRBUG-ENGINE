import React from 'react';
import { Cpu, RotateCcw, Sparkles, BookOpen, User, LogOut } from 'lucide-react';

interface HeaderProps {
  onReset: () => void;
  onOpenGuide: () => void;
  onLogout?: () => void;
  userName?: string;
  activePresetTitle?: string;
  repoName?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onReset,
  onOpenGuide,
  onLogout,
  userName,
  activePresetTitle,
  repoName = "acme-commerce-api"
}) => {
  return (
    <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-900/80 backdrop-blur-sm shrink-0 z-40">
      {/* Brand Navigation */}
      <div className="flex items-center space-x-4">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-md shadow-blue-500/20">
          <Cpu className="w-5 h-5" />
        </div>
        <div className="flex items-center space-x-2 text-sm">
          <span className="font-semibold text-white tracking-tight">AutoFix Engine</span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-400 font-mono text-xs">{repoName}</span>
        </div>
      </div>

      {/* Engine Status & User / Preset Controls */}
      <div className="flex items-center space-x-3">
        <div className="hidden sm:flex items-center space-x-2 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider">
            Engine Active
          </span>
        </div>

        {activePresetTitle && (
          <div className="hidden md:flex items-center px-3 py-1 bg-slate-800/60 rounded-lg text-xs text-slate-400 border border-slate-700/60">
            <Sparkles className="w-3.5 h-3.5 text-blue-400 mr-1.5" />
            <span className="text-slate-500 mr-1">Preset:</span>
            <span className="font-medium text-slate-200 truncate max-w-[180px]">
              {activePresetTitle}
            </span>
          </div>
        )}

        <button
          onClick={onOpenGuide}
          className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-300 hover:text-white bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 transition-all cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5 mr-1.5" />
          User Guide (PDF)
        </button>

        <button
          onClick={onReset}
          className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700/80 transition-colors"
          title="Reset Source & Stack Trace Session"
        >
          <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
          Reset Session
        </button>

        {userName && (
          <div className="flex items-center space-x-2 pl-2 border-l border-slate-800">
            <div className="hidden lg:flex items-center space-x-1.5 px-2.5 py-1 bg-slate-800 rounded-lg border border-slate-700/60 text-xs text-slate-200">
              <User className="w-3.5 h-3.5 text-blue-400" />
              <span className="font-medium truncate max-w-[120px]">{userName}</span>
            </div>

            {onLogout && (
              <button
                onClick={onLogout}
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors cursor-pointer"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
};



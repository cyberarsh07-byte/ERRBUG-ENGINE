import React from 'react';
import { Terminal, AlertTriangle, Sparkles, SlidersHorizontal } from 'lucide-react';
import { REPAIR_PRESETS } from '../data/presets';
import { RepairPreset } from '../types';

interface StackTraceInputProps {
  stackTrace: string;
  issueDescription: string;
  strictMode: boolean;
  preserveComments: boolean;
  onStackTraceChange: (val: string) => void;
  onIssueDescriptionChange: (val: string) => void;
  onToggleStrictMode: () => void;
  onTogglePreserveComments: () => void;
  onSelectPreset: (preset: RepairPreset) => void;
}

export const StackTraceInput: React.FC<StackTraceInputProps> = ({
  stackTrace,
  issueDescription,
  strictMode,
  preserveComments,
  onStackTraceChange,
  onIssueDescriptionChange,
  onToggleStrictMode,
  onTogglePreserveComments,
  onSelectPreset,
}) => {
  return (
    <div className="space-y-4">
      {/* Preset Scenarios Selector */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
          <span className="flex items-center">
            <Sparkles className="w-3.5 h-3.5 mr-1.5 text-blue-400" />
            Quick Bug Presets (1-Click Repair)
          </span>
          <span className="text-[10px] text-slate-500 font-normal">
            Auto-populates file & error log
          </span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {REPAIR_PRESETS.slice(0, 4).map((preset) => (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className="text-left p-2.5 rounded-lg border border-slate-800 bg-slate-900/80 hover:bg-slate-800 transition-all text-xs group flex flex-col justify-between shadow-xs hover:border-blue-500/50"
            >
              <div>
                <span className="inline-block px-1.5 py-0.5 text-[10px] font-medium rounded bg-slate-800 text-blue-400 mb-1 border border-slate-700/50">
                  {preset.category}
                </span>
                <p className="font-medium text-slate-200 group-hover:text-blue-300 line-clamp-1">
                  {preset.title}
                </p>
              </div>
              <span className="text-[10px] font-mono text-slate-500 mt-1 truncate">
                {preset.filename}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Stack Trace / Error Input Box */}
      <div className="rounded-xl border border-slate-800 bg-[#0d1117] overflow-hidden shadow-sm">
        <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-semibold text-slate-300">
              Stack Trace / Linter Error Log
            </span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">Terminal Output</span>
        </div>

        <textarea
          value={stackTrace}
          onChange={(e) => onStackTraceChange(e.target.value)}
          placeholder="Paste console error log, stack trace, or linter output here..."
          rows={5}
          spellCheck={false}
          className="w-full p-3 font-mono text-xs bg-[#0d1117] text-amber-300/90 leading-relaxed focus:outline-none border-none whitespace-pre resize-y"
        />
      </div>

      {/* Issue Description / Context */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-300 flex items-center">
          <AlertTriangle className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
          Additional Issue Context / Reproduce Steps
        </label>
        <input
          type="text"
          value={issueDescription}
          onChange={(e) => onIssueDescriptionChange(e.target.value)}
          placeholder="e.g. Occurs when user session payload is incomplete..."
          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-800 bg-slate-900 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      {/* Repair Flags Toggles */}
      <div className="flex items-center space-x-6 pt-1 text-xs text-slate-300">
        <div className="flex items-center space-x-2">
          <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
          <span className="font-semibold text-slate-200">Flags:</span>
        </div>

        <label className="flex items-center space-x-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={strictMode}
            onChange={onToggleStrictMode}
            className="rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5"
          />
          <span className="text-slate-400">Strict Type Safety</span>
        </label>

        <label className="flex items-center space-x-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={preserveComments}
            onChange={onTogglePreserveComments}
            className="rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5"
          />
          <span className="text-slate-400">Preserve Comments</span>
        </label>
      </div>
    </div>
  );
};


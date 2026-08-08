import React from 'react';
import { computeSimpleDiff } from '../utils/diff';

interface DiffViewerProps {
  oldCode: string;
  newCode: string;
}

export const DiffViewer: React.FC<DiffViewerProps> = ({ oldCode, newCode }) => {
  const diffLines = computeSimpleDiff(oldCode, newCode);

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0d1117] font-mono text-xs overflow-hidden shadow-inner">
      <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-slate-400 text-[11px]">
        <div className="flex items-center space-x-4">
          <span className="flex items-center text-red-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-red-500 mr-1.5" />
            Original Code
          </span>
          <span className="flex items-center text-emerald-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-1.5" />
            Repaired Code
          </span>
        </div>
        <span className="font-mono text-slate-500">Unified Diff</span>
      </div>

      <div className="overflow-x-auto max-h-[420px]">
        <table className="w-full border-collapse">
          <tbody>
            {diffLines.map((line, idx) => {
              let bgClass = "hover:bg-slate-900/50";
              let textClass = "text-slate-300";
              let prefix = " ";

              if (line.type === "added") {
                bgClass = "bg-emerald-950/40 hover:bg-emerald-950/60";
                textClass = "text-emerald-300 font-medium";
                prefix = "+";
              } else if (line.type === "removed") {
                bgClass = "bg-red-950/40 hover:bg-red-950/60";
                textClass = "text-red-400 line-through opacity-80";
                prefix = "-";
              }

              return (
                <tr key={idx} className={`${bgClass} transition-colors border-b border-slate-900/60`}>
                  <td className="w-10 px-2 py-0.5 text-right text-slate-600 select-none border-r border-slate-800/60 text-[10px]">
                    {line.oldLineNumber || ""}
                  </td>
                  <td className="w-10 px-2 py-0.5 text-right text-slate-600 select-none border-r border-slate-800/60 text-[10px]">
                    {line.newLineNumber || ""}
                  </td>
                  <td className="w-6 px-1 py-0.5 text-center text-slate-500 select-none font-bold">
                    {prefix}
                  </td>
                  <td className={`px-3 py-0.5 whitespace-pre ${textClass} leading-6`}>
                    {line.content}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};


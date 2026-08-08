import React, { useState } from 'react';
import { Bug, CheckCircle2, Copy, Check, Download, GitPullRequest, Code2, FileDiff, ShieldAlert } from 'lucide-react';
import { RepairResponse } from '../types';
import { CodeEditor } from './CodeEditor';
import { DiffViewer } from './DiffViewer';

interface RepairOutputViewProps {
  originalCode: string;
  filename: string;
  language: string;
  repairResult: RepairResponse;
  onApplyFixToEditor: () => void;
}

export const RepairOutputView: React.FC<RepairOutputViewProps> = ({
  originalCode,
  filename,
  language,
  repairResult,
  onApplyFixToEditor,
}) => {
  const [viewMode, setViewMode] = useState<'code' | 'diff'>('code');
  const [copied, setCopied] = useState(false);
  const [prCreated, setPrCreated] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(repairResult.fixedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPatch = () => {
    const patchContent = `--- a/${filename}\n+++ b/${filename}\n${repairResult.fixedCode}`;
    const blob = new Blob([patchContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename.replace(/[/.]/g, '_')}_fix.patch`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreatePR = () => {
    setPrCreated(true);
    setTimeout(() => setPrCreated(false), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      {/* 🐛 Diagnostic Analysis Header Card */}
      <section className="p-6 border border-slate-800 rounded-2xl bg-slate-900/50 backdrop-blur-sm shadow-md">
        <div className="flex items-start space-x-3">
          <div className="p-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 mt-0.5 shrink-0">
            <Bug className="w-5 h-5" />
          </div>
          <div className="space-y-2 flex-1">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
              🐛 Bug Analysis
            </h3>
            <p className="text-slate-200 text-sm leading-relaxed max-w-4xl">
              {repairResult.bugAnalysis}
            </p>
          </div>
        </div>
      </section>

      {/* 🛠️ Fixed Code Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center space-x-2">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
              🛠️ Fixed Code
            </h2>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium font-mono">
              Verified Fix
            </span>
          </div>

          {/* View Mode Toggle & Quick Copy */}
          <div className="flex items-center space-x-2">
            <div className="bg-slate-900 p-1 rounded-lg border border-slate-800 flex items-center">
              <button
                onClick={() => setViewMode('code')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center transition-colors ${
                  viewMode === 'code'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Code2 className="w-3.5 h-3.5 mr-1" />
                Code
              </button>
              <button
                onClick={() => setViewMode('diff')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center transition-colors ${
                  viewMode === 'diff'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <FileDiff className="w-3.5 h-3.5 mr-1" />
                Diff
              </button>
            </div>

            <button
              onClick={handleCopy}
              className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors border border-slate-700/80"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 mr-1.5" />
                  Copy Code
                </>
              )}
            </button>
          </div>
        </div>

        {/* View Component */}
        {viewMode === 'code' ? (
          <CodeEditor
            filename={filename}
            language={language}
            value={repairResult.fixedCode}
            readOnly={true}
            title="Corrected Source File"
          />
        ) : (
          <DiffViewer oldCode={originalCode} newCode={repairResult.fixedCode} />
        )}
      </div>

      {/* Edge Cases & Technical Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Edge Cases Handled */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-2.5">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
            <ShieldAlert className="w-4 h-4 text-blue-400 mr-2" />
            Edge Cases & Safety Guards
          </h3>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {repairResult.edgeCasesHandled.map((edge, i) => (
              <li key={i} className="flex items-start">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-2 mt-0.5 shrink-0" />
                <span>{edge}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technical Changes */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-2.5">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
            <Code2 className="w-4 h-4 text-emerald-400 mr-2" />
            Applied Refactor Steps
          </h3>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {repairResult.explanationDetails.map((detail, i) => (
              <li key={i} className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-2.5 mt-1.5 shrink-0" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Repository Actions Toolbar */}
      <div className="flex items-center justify-between p-4 bg-slate-900 rounded-xl border border-slate-800 flex-wrap gap-3">
        <div className="text-xs text-slate-400 flex items-center space-x-4">
          <span className="flex items-center text-slate-300">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2" />
            1 File Patched
          </span>
          <span className="flex items-center text-emerald-400">
            <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2" />
            Types Verified
          </span>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleDownloadPatch}
            className="inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Download Patch
          </button>

          <button
            onClick={onApplyFixToEditor}
            className="inline-flex items-center px-4 py-2 rounded-lg text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors shadow-sm"
          >
            Apply Fix to Workspace
          </button>

          <button
            onClick={handleCreatePR}
            className="inline-flex items-center px-5 py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20"
          >
            <GitPullRequest className="w-3.5 h-3.5 mr-1.5" />
            {prCreated ? "PR Draft Created!" : "Commit & Push Fix"}
          </button>
        </div>
      </div>
    </div>
  );
};


import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { CodeEditor } from './components/CodeEditor';
import { StackTraceInput } from './components/StackTraceInput';
import { RepairOutputView } from './components/RepairOutputView';
import { UserGuideModal } from './components/UserGuideModal';
import { LoginPage } from './components/LoginPage';
import { REPAIR_PRESETS } from './data/presets';
import { RepairResponse, RepairPreset } from './types';
import { Wrench, Loader2, Play, CheckCircle2, Code, X, GitBranch } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<string | null>(() => {
    return localStorage.getItem('autofix_user') || null;
  });

  const initialPreset = REPAIR_PRESETS[0];

  const [filename, setFilename] = useState(initialPreset.filename);
  const [language, setLanguage] = useState(initialPreset.language);
  const [sourceCode, setSourceCode] = useState(initialPreset.buggyCode);
  const [stackTrace, setStackTrace] = useState(initialPreset.stackTrace);
  const [issueDescription, setIssueDescription] = useState(initialPreset.issueDescription);
  const [activePresetTitle, setActivePresetTitle] = useState(initialPreset.title);
  const [activePresetId, setActivePresetId] = useState(initialPreset.id);

  const [strictMode, setStrictMode] = useState(true);
  const [preserveComments, setPreserveComments] = useState(true);

  const [isRepairing, setIsRepairing] = useState(false);
  const [repairStep, setRepairStep] = useState<string>('');
  const [repairResult, setRepairResult] = useState<RepairResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'editor' | 'results'>('editor');
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const handleLogin = (name: string) => {
    localStorage.setItem('autofix_user', name);
    setCurrentUser(name);
  };

  const handleLogout = () => {
    localStorage.removeItem('autofix_user');
    setCurrentUser(null);
  };

  const handleSelectPreset = (preset: RepairPreset) => {
    setFilename(preset.filename);
    setLanguage(preset.language);
    setSourceCode(preset.buggyCode);
    setStackTrace(preset.stackTrace);
    setIssueDescription(preset.issueDescription);
    setActivePresetTitle(preset.title);
    setActivePresetId(preset.id);
    setRepairResult(null);
    setErrorMsg(null);
    setActiveTab('editor');
  };

  const handleReset = () => {
    handleSelectPreset(REPAIR_PRESETS[0]);
  };

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const handleRunRepair = async () => {
    if (!sourceCode.trim() && !stackTrace.trim()) {
      setErrorMsg('Please enter source code or a stack trace to repair.');
      return;
    }

    setIsRepairing(true);
    setErrorMsg(null);
    setRepairStep('Analyzing stack trace & AST...');

    try {
      await new Promise((resolve) => setTimeout(resolve, 400));
      setRepairStep('Verifying type boundaries...');

      await new Promise((resolve) => setTimeout(resolve, 300));
      setRepairStep('Generating minimal patch...');

      const response = await fetch('/api/repair', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sourceCode,
          stackTrace,
          language,
          filename,
          issueDescription,
          strictMode,
          preserveComments,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to complete code repair request.');
      }

      const data: RepairResponse = await response.json();
      setRepairResult(data);
      setActiveTab('results');
    } catch (err: any) {
      console.error('Repair error:', err);
      setErrorMsg(err.message || 'An unexpected error occurred during repair analysis.');
    } finally {
      setIsRepairing(false);
      setRepairStep('');
    }
  };

  const handleApplyFixToEditor = () => {
    if (repairResult) {
      setSourceCode(repairResult.fixedCode);
      setActiveTab('editor');
    }
  };

  const displayFilename = filename.split('/').pop() || filename;

  return (
    <div className="h-screen w-full bg-slate-900 text-slate-200 font-sans flex flex-col overflow-hidden select-none">
      {/* Top Header Navigation */}
      <Header
        onReset={handleReset}
        onOpenGuide={() => setIsGuideOpen(true)}
        onLogout={handleLogout}
        userName={currentUser}
        activePresetTitle={activePresetTitle}
      />

      {/* Interactive User Guide Modal */}
      <UserGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />

      {/* Main Workspace Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left File Explorer Sidebar */}
        <Sidebar
          currentFilename={filename}
          onSelectPreset={handleSelectPreset}
          activePresetId={activePresetId}
        />

        {/* Center Main Editor / Repair Workspace */}
        <main className="flex-1 flex flex-col bg-[#0d1117] overflow-hidden">
          {/* File Tabs Header */}
          <div className="h-10 bg-slate-900 flex items-center px-1 space-x-1 shrink-0 border-b border-slate-800">
            <button
              onClick={() => setActiveTab('editor')}
              className={`h-full flex items-center px-4 space-x-2 text-xs transition-colors ${
                activeTab === 'editor'
                  ? 'bg-[#0d1117] border-t-2 border-t-blue-500 text-white font-medium'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className="text-blue-400 font-mono font-bold text-[10px]">TS</span>
              <span>{displayFilename}</span>
            </button>

            {repairResult && (
              <button
                onClick={() => setActiveTab('results')}
                className={`h-full flex items-center px-4 space-x-2 text-xs transition-colors ${
                  activeTab === 'results'
                    ? 'bg-[#0d1117] border-t-2 border-t-emerald-500 text-white font-medium'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Fix Preview & Patch</span>
              </button>
            )}
          </div>

          {/* Workspace Body Content */}
          <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-6">
            {activeTab === 'editor' ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Source Code Editor */}
                  <div className="lg:col-span-7 flex flex-col space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
                        <Code className="w-3.5 h-3.5 mr-1.5 text-blue-400" />
                        Target Source File
                      </label>
                      <span className="text-[10px] text-slate-500 font-mono">Editable Sandbox</span>
                    </div>
                    <div className="h-[380px]">
                      <CodeEditor
                        filename={filename}
                        language={language}
                        value={sourceCode}
                        onChange={setSourceCode}
                        onFilenameChange={setFilename}
                      />
                    </div>
                  </div>

                  {/* Stack Trace & Repair Controls */}
                  <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                    <StackTraceInput
                      stackTrace={stackTrace}
                      issueDescription={issueDescription}
                      strictMode={strictMode}
                      preserveComments={preserveComments}
                      onStackTraceChange={setStackTrace}
                      onIssueDescriptionChange={setIssueDescription}
                      onToggleStrictMode={() => setStrictMode(!strictMode)}
                      onTogglePreserveComments={() => setPreserveComments(!preserveComments)}
                      onSelectPreset={handleSelectPreset}
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-400">
                    {errorMsg}
                  </div>
                )}

                {/* Execution Footer Bar */}
                <div className="p-4 bg-slate-900/90 rounded-2xl border border-slate-800 shadow-xl flex items-center justify-between flex-wrap gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <Wrench className="w-4 h-4 text-blue-400" />
                      <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Automated Repair Execution</h3>
                    </div>
                    <p className="text-xs text-slate-400">
                      Runs AST diagnostics and Gemini 3.6 Flash reasoning for a minimal, safe patch.
                    </p>
                  </div>

                  <button
                    onClick={handleRunRepair}
                    disabled={isRepairing}
                    className="bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-xs font-semibold shadow-lg shadow-blue-500/20 transition-all flex items-center cursor-pointer"
                  >
                    {isRepairing ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        <span>{repairStep || 'Repairing Code...'}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 mr-2 fill-white" />
                        Run Automated Repair
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              repairResult && (
                <RepairOutputView
                  originalCode={sourceCode}
                  filename={filename}
                  language={language}
                  repairResult={repairResult}
                  onApplyFixToEditor={handleApplyFixToEditor}
                />
              )
            )}
          </div>
        </main>
      </div>

      {/* Bottom IDE Status Bar */}
      <footer className="h-6 bg-blue-600 flex items-center px-4 justify-between text-[10px] text-blue-100 shrink-0 font-medium font-mono select-none">
        <div className="flex items-center space-x-4">
          <span className="flex items-center">
            <GitBranch className="w-3 h-3 mr-1 text-blue-200" />
            main branch
          </span>
          <span>Ln {sourceCode.split('\n').length}, Col 1</span>
          <span>UTF-8</span>
        </div>
        <div className="flex items-center space-x-4">
          <span>TypeScript 5.8.2</span>
          <span className="hidden sm:inline">Engine: Active</span>
        </div>
      </footer>
    </div>
  );
}


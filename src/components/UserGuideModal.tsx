import React, { useState, useEffect } from 'react';
import {
  FileText,
  Download,
  X,
  CheckCircle2,
  Terminal,
  Code2,
  Sparkles,
  Cpu,
  Wrench,
  ShieldCheck,
  Play,
  ArrowRight,
  BookOpen,
  Layers,
  Database,
  RefreshCw,
  Clock,
  User,
} from 'lucide-react';
import { downloadUserGuidePDF } from '../utils/pdfGenerator';
import { getRecentLoginLogs, UserLoginRecord } from '../lib/firebase';

interface UserGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UserGuideModal: React.FC<UserGuideModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'steps' | 'features' | 'presets' | 'logins'>('overview');
  const [loginLogs, setLoginLogs] = useState<UserLoginRecord[]>([]);
  const [isLoadingLogs, setIsLoadingLogs] = useState(false);

  useEffect(() => {
    if (activeTab === 'logins') {
      fetchLogs();
    }
  }, [activeTab]);

  const fetchLogs = async () => {
    setIsLoadingLogs(true);
    const logs = await getRecentLoginLogs();
    setLoginLogs(logs);
    setIsLoadingLogs(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-200">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-blue-600/20 border border-blue-500/30 rounded-xl flex items-center justify-center text-blue-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white tracking-tight flex items-center">
                AutoFix Engine — User Guide & Manual
              </h2>
              <p className="text-xs text-slate-400">
                Step-by-step operational instructions & system manual
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => downloadUserGuidePDF()}
              className="inline-flex items-center px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-md shadow-blue-500/20 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 mr-2" />
              Download PDF Guide
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 bg-slate-950/60 border-b border-slate-800 flex space-x-2 text-xs font-medium">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-3 border-b-2 transition-colors flex items-center space-x-2 ${
              activeTab === 'overview'
                ? 'border-blue-500 text-blue-400 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('steps')}
            className={`py-3 px-3 border-b-2 transition-colors flex items-center space-x-2 ${
              activeTab === 'steps'
                ? 'border-blue-500 text-blue-400 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Play className="w-3.5 h-3.5" />
            <span>Step-by-Step Guide</span>
          </button>

          <button
            onClick={() => setActiveTab('features')}
            className={`py-3 px-3 border-b-2 transition-colors flex items-center space-x-2 ${
              activeTab === 'features'
                ? 'border-blue-500 text-blue-400 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Core Features</span>
          </button>

          <button
            onClick={() => setActiveTab('presets')}
            className={`py-3 px-3 border-b-2 transition-colors flex items-center space-x-2 ${
              activeTab === 'presets'
                ? 'border-blue-500 text-blue-400 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Bug Presets</span>
          </button>

          <button
            onClick={() => setActiveTab('logins')}
            className={`py-3 px-3 border-b-2 transition-colors flex items-center space-x-2 ${
              activeTab === 'logins'
                ? 'border-blue-500 text-blue-400 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Database className="w-3.5 h-3.5 text-blue-400" />
            <span>Firebase Login Audit</span>
          </button>
        </div>

        {/* Modal Content Area */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-xs text-slate-300">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                <h3 className="text-sm font-semibold text-white flex items-center">
                  <Wrench className="w-4 h-4 text-blue-400 mr-2" />
                  What is AutoFix Engine?
                </h3>
                <p className="leading-relaxed text-slate-300">
                  AutoFix Engine is an automated AI coding assistant and bug repair workspace. It combines static abstract syntax tree (AST) checks with high-performance Gemini 3.6 Flash reasoning to fix runtime exceptions, type violations, null pointer bugs, and edge case leaks in real time.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-800/40 border border-slate-700/50 rounded-xl space-y-2">
                  <div className="w-7 h-7 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400 font-bold">
                    1
                  </div>
                  <h4 className="font-semibold text-slate-100">Code & Error Input</h4>
                  <p className="text-slate-400 text-[11px] leading-normal">
                    Paste your broken TypeScript or JavaScript file and standard stack trace output.
                  </p>
                </div>

                <div className="p-4 bg-slate-800/40 border border-slate-700/50 rounded-xl space-y-2">
                  <div className="w-7 h-7 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-400 font-bold">
                    2
                  </div>
                  <h4 className="font-semibold text-slate-100">Gemini AI Synthesis</h4>
                  <p className="text-slate-400 text-[11px] leading-normal">
                    The engine evaluates execution flow, applies strict type guards, and patches null boundaries.
                  </p>
                </div>

                <div className="p-4 bg-slate-800/40 border border-slate-700/50 rounded-xl space-y-2">
                  <div className="w-7 h-7 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-400 font-bold">
                    3
                  </div>
                  <h4 className="font-semibold text-slate-100">Unified Diff & Patch</h4>
                  <p className="text-slate-400 text-[11px] leading-normal">
                    Compare changes side-by-side, download standard .patch files, or update your workspace.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'steps' && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                Step-by-Step Instructions for New Users
              </h3>

              <div className="space-y-3">
                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-semibold text-white">Select or Load a File</h4>
                    <p className="text-slate-400 leading-relaxed">
                      Use the left-hand <strong>File Explorer</strong> to click any sample preset (e.g., <code className="text-blue-300 font-mono">paymentService.ts</code>) or write your own code directly in the code editor.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-semibold text-white">Provide Terminal Stack Trace</h4>
                    <p className="text-slate-400 leading-relaxed">
                      Paste the stack trace, error log, or linter output into the terminal input box on the right. You can also specify extra reproduction steps if available.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-semibold text-white">Trigger Repair Execution</h4>
                    <p className="text-slate-400 leading-relaxed">
                      Click the green/blue <strong>"Run Automated Repair"</strong> button at the bottom. The system will process AST validation and generate a minimal patch.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    4
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-semibold text-white">Inspect Diff & Apply Patch</h4>
                    <p className="text-slate-400 leading-relaxed">
                      Switch between <strong>Code View</strong> and <strong>Unified Diff View</strong> to review exact line additions/deletions. Click <strong>"Apply Fix to Workspace"</strong> or download the <code className="text-emerald-400 font-mono">.patch</code> file.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'features' && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                Core Engine Capabilities
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
                  <div className="flex items-center text-blue-400 font-semibold">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Strict Type Guarding
                  </div>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Ensures strict null check adherence and prevents object property access on <code className="text-slate-200">undefined</code> or <code className="text-slate-200">null</code> values.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
                  <div className="flex items-center text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Async Error Boundaries
                  </div>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Wraps unhandled async promises in safe <code className="text-slate-200">try/catch</code> blocks with fallback error reporting.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
                  <div className="flex items-center text-amber-400 font-semibold">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Tab Key Formatting
                  </div>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Includes a custom editor keybinding for indentation using 2 spaces without losing cursor focus.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
                  <div className="flex items-center text-teal-400 font-semibold">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Unified Diff & Patch Export
                  </div>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Generates clean unified diffs with line numbering and exportable Git patches ready for pull requests.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'presets' && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                1-Click Preset Bug Scenarios
              </h3>

              <div className="space-y-2">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="font-mono text-xs text-blue-400 font-medium">paymentService.ts</span>
                    <p className="text-slate-300 font-medium text-xs mt-0.5">Null Pointer in Checkout Session</p>
                    <p className="text-slate-500 text-[11px]">Fixes TS2532: Object is possibly undefined in pricing calculations.</p>
                  </div>
                  <span className="px-2 py-0.5 bg-red-500/10 text-red-400 border border-red-500/20 text-[10px] rounded font-mono">
                    Type Error
                  </span>
                </div>

                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="font-mono text-xs text-blue-400 font-medium">userRepository.ts</span>
                    <p className="text-slate-300 font-medium text-xs mt-0.5">Uncaught Async Promise Rejection</p>
                    <p className="text-slate-500 text-[11px]">Fixes unhandled HTTP network errors during user database sync.</p>
                  </div>
                  <span className="px-2 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] rounded font-mono">
                    Async Error
                  </span>
                </div>

                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="font-mono text-xs text-blue-400 font-medium">useDataFetcher.ts</span>
                    <p className="text-slate-300 font-medium text-xs mt-0.5">React State Update on Unmounted Component</p>
                    <p className="text-slate-500 text-[11px]">Fixes memory leaks by adding cancellation guards inside useEffect hooks.</p>
                  </div>
                  <span className="px-2 py-0.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-[10px] rounded font-mono">
                    React Hook
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'logins' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center">
                    <Database className="w-4 h-4 text-blue-400 mr-2" />
                    Firestore User Login Audit Logs
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Live records saved to collection <code className="text-blue-300 font-mono font-bold">user_logins</code> in project <code className="text-blue-300 font-mono">my-fix-engine</code>.
                  </p>
                </div>
                <button
                  onClick={fetchLogs}
                  disabled={isLoadingLogs}
                  className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${isLoadingLogs ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
              </div>

              {isLoadingLogs ? (
                <div className="p-8 text-center text-slate-400 space-y-2">
                  <RefreshCw className="w-6 h-6 animate-spin mx-auto text-blue-400" />
                  <p className="text-xs font-mono">Querying Firestore database...</p>
                </div>
              ) : loginLogs.length === 0 ? (
                <div className="p-6 bg-slate-950 border border-slate-800 rounded-xl text-center space-y-2 text-slate-400">
                  <Clock className="w-6 h-6 mx-auto text-slate-600" />
                  <p className="text-xs font-semibold text-slate-300">No Login Logs Found</p>
                  <p className="text-[11px] text-slate-500">
                    When users log into the application, their login name, date, and time are automatically saved here.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {loginLogs.map((log, index) => (
                    <div
                      key={log.id || index}
                      className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold">
                          <User className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-semibold text-white">{log.userName}</p>
                          <p className="text-[11px] text-slate-400 flex items-center space-x-2 mt-0.5">
                            <span>Date: {log.loginDate}</span>
                            <span>•</span>
                            <span>Time: {log.loginTime}</span>
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] rounded font-mono">
                        Saved in Firestore
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs">
          <span className="text-slate-400">
            Need a local document? Click to generate a PDF guide.
          </span>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => downloadUserGuidePDF()}
              className="inline-flex items-center px-4 py-2 rounded-lg font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-md shadow-blue-500/20 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 mr-2" />
              Download PDF Guide
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { FileCode, Copy, Check } from 'lucide-react';

interface CodeEditorProps {
  filename: string;
  language: string;
  value: string;
  onChange?: (val: string) => void;
  onFilenameChange?: (name: string) => void;
  readOnly?: boolean;
  title?: string;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  filename,
  language,
  value,
  onChange,
  onFilenameChange,
  readOnly = false,
}) => {
  const [copied, setCopied] = React.useState(false);
  const lines = value.split('\n');

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0d1117] text-slate-200 overflow-hidden shadow-lg flex flex-col h-full font-mono">
      {/* Editor Header Bar */}
      <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <FileCode className="w-4 h-4 text-blue-400" />
          {onFilenameChange ? (
            <input
              type="text"
              value={filename}
              onChange={(e) => onFilenameChange(e.target.value)}
              className="bg-slate-950 text-xs font-mono font-medium text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 rounded px-2 py-0.5 border border-slate-700/80"
            />
          ) : (
            <span className="text-xs font-mono font-medium text-slate-300">{filename}</span>
          )}
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-blue-400 font-semibold uppercase">
            {language}
          </span>
        </div>

        <div className="flex items-center space-x-3">
          <span className="text-[11px] text-slate-500 font-mono hidden sm:inline">
            {lines.length} lines
          </span>
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            title="Copy Code"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Editor Body */}
      <div className="relative flex-1 font-mono text-xs overflow-auto min-h-[220px]">
        <div className="flex min-h-full">
          {/* Line Numbers */}
          <div className="py-3 px-3 bg-slate-900/80 text-slate-600 select-none text-right font-mono min-w-[3rem] border-r border-slate-800/80 leading-6">
            {lines.map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>

          {/* Code Textarea or Display */}
          <div className="flex-1 relative bg-[#0d1117]">
            {readOnly ? (
              <pre className="p-3 text-slate-300 leading-6 whitespace-pre font-mono overflow-x-auto">
                {value}
              </pre>
            ) : (
              <textarea
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Tab') {
                    e.preventDefault();
                    const target = e.currentTarget;
                    const start = target.selectionStart;
                    const end = target.selectionEnd;
                    const val = target.value;
                    const newValue = val.substring(0, start) + '  ' + val.substring(end);
                    onChange?.(newValue);
                    setTimeout(() => {
                      target.selectionStart = target.selectionEnd = start + 2;
                    }, 0);
                  }
                }}
                placeholder="// Paste or write source code here..."
                spellCheck={false}
                className="w-full h-full p-3 bg-transparent text-slate-200 font-mono text-xs leading-6 resize-none focus:outline-none border-none whitespace-pre"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};


import React, { useState, useEffect } from 'react';
import { Cpu, KeyRound, User, Lock, AlertCircle, ArrowRight, ShieldCheck, ShieldAlert, RefreshCw } from 'lucide-react';
import { recordUserLogin } from '../lib/firebase';

interface LoginPageProps {
  onLogin: (userName: string) => void;
}

const MAX_FAILED_ATTEMPTS = 4;

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [userName, setUserName] = useState('');
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [failedAttempts, setFailedAttempts] = useState<number>(() => {
    const saved = localStorage.getItem('autofix_login_failed_attempts');
    return saved ? parseInt(saved, 10) : 0;
  });

  const isBlocked = failedAttempts >= MAX_FAILED_ATTEMPTS;

  useEffect(() => {
    localStorage.setItem('autofix_login_failed_attempts', failedAttempts.toString());
  }, [failedAttempts]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isBlocked || isLoggingIn) return;

    setErrorMsg(null);

    const trimmedName = userName.trim();
    if (!trimmedName) {
      setErrorMsg('Please enter your name to proceed.');
      return;
    }

    if (passcode !== 'FAULT679') {
      const newCount = failedAttempts + 1;
      setFailedAttempts(newCount);

      if (newCount >= MAX_FAILED_ATTEMPTS) {
        setErrorMsg('Access blocked: You have entered an incorrect passcode 4 times.');
      } else {
        const remaining = MAX_FAILED_ATTEMPTS - newCount;
        setErrorMsg(`Incorrect passcode. ${remaining} attempt${remaining > 1 ? 's' : ''} remaining before lockout.`);
      }
      return;
    }

    // Success - reset failed attempts & record login in Firebase
    setIsLoggingIn(true);
    setFailedAttempts(0);
    localStorage.removeItem('autofix_login_failed_attempts');

    try {
      await recordUserLogin(trimmedName);
    } catch (err) {
      console.warn("Failed to record login to Firebase:", err);
    } finally {
      setIsLoggingIn(false);
      onLogin(trimmedName);
    }
  };

  const handleResetLockout = () => {
    setFailedAttempts(0);
    localStorage.removeItem('autofix_login_failed_attempts');
    setErrorMsg(null);
    setPasscode('');
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 flex items-center justify-center p-4 font-sans text-slate-200">
      <div className="w-full max-w-md space-y-6">
        {/* Brand Logo & Heading */}
        <div className="text-center space-y-2">
          <div className="inline-flex w-12 h-12 bg-blue-600 rounded-2xl items-center justify-center text-white shadow-xl shadow-blue-500/20 mb-2">
            <Cpu className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">AutoFix Engine</h1>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            Automated Code Repair & Diagnostic Workspace
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2 text-xs font-semibold text-blue-400 uppercase tracking-widest">
              <KeyRound className="w-4 h-4" />
              <span>Authorized Access</span>
            </div>
            {failedAttempts > 0 && !isBlocked && (
              <span className="text-[11px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                Attempts: {failedAttempts}/{MAX_FAILED_ATTEMPTS}
              </span>
            )}
          </div>

          {/* Blocked State Banner */}
          {isBlocked && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl space-y-2 text-xs">
              <div className="flex items-center space-x-2 text-red-400 font-bold">
                <ShieldAlert className="w-5 h-5 shrink-0 text-red-400" />
                <span>Account Access Locked</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                You have entered an incorrect passcode 4 times consecutively. Security protocol has locked access to prevent unauthorized intrusion.
              </p>
              <button
                onClick={handleResetLockout}
                className="mt-2 inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-500/30 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
                Reset Security Lockout
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* User Name Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center">
                <User className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                Developer Name
              </label>
              <input
                type="text"
                required
                disabled={isBlocked}
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="e.g., Alex Rivera"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>

            {/* Passcode Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center">
                <Lock className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                Passcode
              </label>
              <input
                type="password"
                required
                disabled={isBlocked}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="w-full px-3.5 py-2.5 text-xs font-mono rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>

            {/* Security Notice */}
            {!isBlocked && (
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 text-[11px] text-slate-400 flex items-start space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  Authorized access only. Enter your developer name and secure passcode to authenticate.
                </span>
              </div>
            )}

            {/* Error Message Display */}
            {errorMsg && !isBlocked && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-400 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isBlocked || isLoggingIn}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoggingIn ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                  <span>Authenticating & Syncing to Firebase...</span>
                </>
              ) : (
                <>
                  <span>Authenticate & Enter Engine</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer Info */}
        <p className="text-center text-[11px] text-slate-500 font-mono">
          AutoFix Workspace v2.4 • Gemini 3.6 Flash Active
        </p>
      </div>
    </div>
  );
};

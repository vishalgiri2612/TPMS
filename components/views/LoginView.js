"use client";
import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  Lock, 
  Mail, 
  CheckCircle2, 
  Sparkles, 
  User, 
  KeyRound, 
  ShieldAlert, 
  AlertTriangle, 
  RefreshCw, 
  Home, 
  ArrowLeft,
  Check,
  Smartphone,
  Server,
  Loader2,
  FileQuestion
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';

export default function LoginView({ setActiveTab }) {
  // Screen Mode State
  const [authMode, setAuthMode] = useState('login'); 
  // Modes: 'login', 'register', 'forgot', 'reset', 'otp', 'verify-email', '403', '404', '500'
  
  const [showSessionModal, setShowSessionModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
  };

  const handleSimulateAction = (nextMode, msg) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (nextMode === 'dashboard') {
        setActiveTab('dashboard');
      } else {
        setAuthMode(nextMode);
      }
      if (msg) triggerToast(msg);
    }, 600);
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 flex flex-col items-center justify-between p-4 md:p-8 relative overflow-hidden font-sans text-white">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-fade-in text-xs font-semibold">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Top Demo Navigation Switcher Bar */}
      <div className="w-full max-w-5xl bg-slate-900/90 border border-slate-800 rounded-2xl p-3 mb-6 backdrop-blur-md z-20 flex items-center justify-between overflow-x-auto gap-2 text-xs">
        <div className="flex items-center gap-2 font-bold text-slate-300 shrink-0">
          <Sparkles className="w-4 h-4 text-blue-400" /> Demo Screen Switcher:
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {[
            { id: 'login', label: 'Login' },
            { id: 'register', label: 'Register' },
            { id: 'forgot', label: 'Forgot Pass' },
            { id: 'otp', label: 'OTP 2FA' },
            { id: 'verify-email', label: 'Verify Email' },
            { id: '403', label: '403 Forbidden' },
            { id: '404', label: '404 Not Found' },
            { id: '500', label: '500 Error' },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setAuthMode(m.id)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-all shrink-0 ${
                authMode === m.id ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {m.label}
            </button>
          ))}
          <button 
            onClick={() => setShowSessionModal(true)}
            className="px-3 py-1.5 rounded-xl font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 shrink-0"
          >
            Session Modal
          </button>
        </div>
      </div>

      {/* Main Container Card */}
      <div className="w-full max-w-5xl my-auto bg-slate-900/80 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-xl z-10 grid grid-cols-1 lg:grid-cols-2">
        
        {/* Left Side: Enterprise Branding & Feature List */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-blue-900/40 via-slate-900 to-slate-950 relative overflow-hidden border-r border-slate-800/80">
          <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />
          
          <div className="relative z-10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="font-extrabold text-white text-xl tracking-tight">NexusTPMS</span>
          </div>

          <div className="relative z-10 my-auto py-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" /> Enterprise Suite v4.2
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight leading-tight mb-4">
              Unified Third-Party Governance & Logistics
            </h1>
            <p className="text-slate-400 text-xs leading-relaxed mb-8 max-w-md">
              Centralize supplier compliance audits, dealer matrix fulfillment, ocean freight tracking, and executive telemetry in a single secure dashboard.
            </p>

            <div className="space-y-3">
              {[
                'Multi-Tenant Role Access Control & 2FA',
                'Real-time Cargo Tracking & Customs Audit',
                'ISO 27001 Certified Security Protocol'
              ].map((f, i) => (
                <div key={i} className="flex items-center gap-3 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 text-[11px] text-slate-500 font-medium">
            © 2026 Nexus Global Technologies Inc. All rights reserved.
          </div>
        </div>

        {/* Right Side: Dynamic Auth & Status Screens */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          
          {/* 1. LOGIN PAGE */}
          {authMode === 'login' && (
            <div className="space-y-6 text-xs animate-fade-in">
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Welcome Back</h2>
                <p className="text-slate-400 text-xs mt-1">Sign in to access your enterprise dashboard.</p>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); handleSimulateAction('dashboard', 'Successfully authenticated! Welcome back.'); }} className="space-y-4">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1.5">Corporate Email</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                    <input type="email" required defaultValue="ramadhir.singh@tpms.enterprise.io" className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-blue-500 font-semibold" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="font-semibold text-slate-300">Password</label>
                    <button type="button" onClick={() => setAuthMode('forgot')} className="text-blue-400 hover:underline text-[11px]">Forgot password?</button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                    <input type="password" required defaultValue="••••••••••••" className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-blue-500" />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-600 rounded" />
                    <span>Remember this device</span>
                  </label>
                </div>

                <Button type="submit" disabled={isLoading} className="w-full py-3 gap-2 shadow-lg shadow-blue-600/30">
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Sign In to Dashboard</span>}
                </Button>
              </form>

              <div className="pt-4 text-center border-t border-slate-800/80 text-slate-400">
                Don't have an enterprise account? <button onClick={() => setAuthMode('register')} className="text-blue-400 font-semibold hover:underline">Request Access</button>
              </div>
            </div>
          )}

          {/* 2. CREATE ACCOUNT PAGE */}
          {authMode === 'register' && (
            <div className="space-y-6 text-xs animate-fade-in">
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Create Enterprise Account</h2>
                <p className="text-slate-400 text-xs mt-1">Register your organization node on NexusTPMS.</p>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); handleSimulateAction('verify-email', 'Verification email sent!'); }} className="space-y-4">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1.5">Full Name</label>
                  <input type="text" required placeholder="Ramadhir Singh" className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-blue-500 font-semibold" />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1.5">Work Email</label>
                  <input type="email" required placeholder="ramadhir@company.com" className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-blue-500 font-semibold" />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1.5">Create Password</label>
                  <input type="password" required placeholder="••••••••••••" className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-blue-500" />
                </div>

                <Button type="submit" disabled={isLoading} className="w-full py-3 gap-2">
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Register Account</span>}
                </Button>
              </form>

              <div className="pt-4 text-center border-t border-slate-800/80 text-slate-400">
                Already registered? <button onClick={() => setAuthMode('login')} className="text-blue-400 font-semibold hover:underline">Sign In</button>
              </div>
            </div>
          )}

          {/* 3. FORGOT PASSWORD */}
          {authMode === 'forgot' && (
            <div className="space-y-6 text-xs animate-fade-in">
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Reset Password</h2>
                <p className="text-slate-400 text-xs mt-1">Enter your work email to receive password recovery instructions.</p>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); handleSimulateAction('reset', 'Password reset instructions sent.'); }} className="space-y-4">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1.5">Work Email Address</label>
                  <input type="email" required placeholder="ramadhir@company.com" className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-blue-500 font-semibold" />
                </div>
                <Button type="submit" disabled={isLoading} className="w-full py-3">Send Recovery Link</Button>
              </form>

              <button onClick={() => setAuthMode('login')} className="text-slate-400 hover:text-white flex items-center gap-1.5 font-semibold">
                <ArrowLeft className="w-4 h-4" /> Back to Sign In
              </button>
            </div>
          )}

          {/* 4. RESET PASSWORD */}
          {authMode === 'reset' && (
            <div className="space-y-6 text-xs animate-fade-in">
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Set New Password</h2>
                <p className="text-slate-400 text-xs mt-1">Choose a strong password for your corporate account.</p>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); handleSimulateAction('login', 'Password successfully updated!'); }} className="space-y-4">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1.5">New Password</label>
                  <input type="password" required placeholder="••••••••••••" className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1.5">Confirm New Password</label>
                  <input type="password" required placeholder="••••••••••••" className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-blue-500" />
                </div>
                <Button type="submit" disabled={isLoading} className="w-full py-3">Update & Sign In</Button>
              </form>
            </div>
          )}

          {/* 5. OTP VERIFICATION 2FA */}
          {authMode === 'otp' && (
            <div className="space-y-6 text-xs text-center animate-fade-in">
              <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center mx-auto border border-blue-500/30">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Two-Factor Authentication</h2>
                <p className="text-slate-400 text-xs mt-1">Enter the 6-digit verification code sent to your mobile device.</p>
              </div>

              <div className="flex justify-center gap-2 my-6">
                {[4, 8, 2, 9, 1, 0].map((num, idx) => (
                  <input key={idx} type="text" maxLength={1} defaultValue={num} className="w-10 h-12 text-center text-lg font-mono font-bold bg-slate-950 border border-slate-800 rounded-xl outline-none focus:border-blue-500 text-white" />
                ))}
              </div>

              <Button onClick={() => handleSimulateAction('dashboard', '2FA verified!')} className="w-full py-3">Verify Code</Button>
            </div>
          )}

          {/* 6. EMAIL VERIFICATION */}
          {authMode === 'verify-email' && (
            <div className="space-y-6 text-xs text-center animate-fade-in">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Check Your Email</h2>
                <p className="text-slate-400 text-xs mt-1">We sent a verification link to <strong>ramadhir@company.com</strong>.</p>
              </div>
              <Button onClick={() => setAuthMode('login')} variant="outline" className="w-full border-slate-700 text-slate-200">Return to Login</Button>
            </div>
          )}

          {/* 7. UNAUTHORIZED / 403 PAGE */}
          {authMode === '403' && (
            <div className="space-y-6 text-xs text-center animate-fade-in">
              <div className="w-14 h-14 rounded-2xl bg-red-600/20 text-red-400 flex items-center justify-center mx-auto border border-red-500/30">
                <ShieldAlert className="w-7 h-7" />
              </div>
              <div>
                <span className="text-red-400 font-mono font-bold text-xs uppercase tracking-wider">Error 403 Forbidden</span>
                <h2 className="text-2xl font-bold text-white tracking-tight mt-1">Access Clearance Denied</h2>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">You do not possess administrative security clearance to inspect this resource. Contact your Super Administrator.</p>
              </div>
              <Button onClick={() => handleSimulateAction('dashboard')} className="w-full py-3 gap-2">
                <Home className="w-4 h-4" /> Return to Dashboard
              </Button>
            </div>
          )}

          {/* 8. 404 NOT FOUND */}
          {authMode === '404' && (
            <div className="space-y-6 text-xs text-center animate-fade-in">
              <div className="w-14 h-14 rounded-2xl bg-amber-600/20 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/30">
                <FileQuestion className="w-7 h-7" />
              </div>
              <div>
                <span className="text-amber-400 font-mono font-bold text-xs uppercase tracking-wider">Error 404</span>
                <h2 className="text-2xl font-bold text-white tracking-tight mt-1">Cargo Manifest Not Found</h2>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">The logistics route or documentation page you requested has been moved or archived.</p>
              </div>
              <Button onClick={() => handleSimulateAction('dashboard')} className="w-full py-3 gap-2">
                <Home className="w-4 h-4" /> Back to Main Telemetry
              </Button>
            </div>
          )}

          {/* 9. 500 SERVER ERROR */}
          {authMode === '500' && (
            <div className="space-y-6 text-xs text-center animate-fade-in">
              <div className="w-14 h-14 rounded-2xl bg-purple-600/20 text-purple-400 flex items-center justify-center mx-auto border border-purple-500/30">
                <Server className="w-7 h-7" />
              </div>
              <div>
                <span className="text-purple-400 font-mono font-bold text-xs uppercase tracking-wider">Error 500</span>
                <h2 className="text-2xl font-bold text-white tracking-tight mt-1">Internal System Recovery</h2>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">Our telemetry clusters are currently synchronizing data nodes. System self-recovery is active.</p>
              </div>
              <Button onClick={() => handleSimulateAction('dashboard', 'Nodes re-synchronized!')} className="w-full py-3 gap-2 bg-purple-600 hover:bg-purple-500">
                <RefreshCw className="w-4 h-4" /> Retry Connection
              </Button>
            </div>
          )}

        </div>
      </div>

      {/* 10. SESSION EXPIRED MODAL */}
      <Modal 
        isOpen={showSessionModal} 
        onClose={() => setShowSessionModal(false)} 
        title="Session Timeout Warning"
      >
        <div className="space-y-4 text-xs">
          <div className="flex items-center gap-3 p-3 bg-amber-50 text-amber-900 border border-amber-200 rounded-2xl">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <p>Your administrative session expired due to 15 minutes of inactivity. Re-authenticate to resume telemetry access.</p>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button onClick={() => setShowSessionModal(false)} variant="outline" size="sm">Cancel</Button>
            <Button onClick={() => { setShowSessionModal(false); handleSimulateAction('dashboard', 'Session extended.'); }} size="sm">Extend Session</Button>
          </div>
        </div>
      </Modal>

    </div>
  );
}

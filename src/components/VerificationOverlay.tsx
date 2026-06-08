import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Inbox, RefreshCw, X } from 'lucide-react';

interface VerificationOverlayProps {
  email: string;
  method: 'magic' | 'manual';
  onConfirm: () => void;
  onCancel: () => void;
}

export function VerificationOverlay({ email, method, onConfirm, onCancel }: VerificationOverlayProps) {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);

    // Auto focus next
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      prevInput?.focus();
    }
  };

  const isComplete = code.every(digit => digit !== '');

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-[2.5rem] p-10 shadow-2xl text-center"
      >
        <button 
          onClick={onCancel}
          className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="w-20 h-20 bg-cyan-500/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-cyan-500/20">
          <Inbox className="text-cyan-400" size={40} />
        </div>

        <h2 className="text-3xl font-bold mb-3">
          {method === 'magic' ? 'Check your Inbox' : 'Verification Required'}
        </h2>
        <p className="text-slate-400 mb-8">
          {method === 'magic' 
            ? <>We've sent a magic link to <span className="text-cyan-400 font-medium">{email}</span>. Click the button below to simulate the link click.</>
            : <>We've sent a unique 6-digit code to <span className="text-cyan-400 font-medium">{email}</span>. Enter it below to continue.</>
          }
        </p>

        {method === 'manual' && (
          <div className="flex justify-between gap-2 mb-8">
            {code.map((digit, i) => (
              <input
                key={i}
                id={`code-${i}`}
                type="text"
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className="w-12 h-14 bg-slate-800 border-2 border-slate-700 rounded-xl text-center text-xl font-bold focus:border-cyan-500 focus:outline-none transition-all"
                maxLength={1}
              />
            ))}
          </div>
        )}

        <button 
          onClick={onConfirm}
          disabled={method === 'manual' && !isComplete}
          className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 mb-6"
        >
          {method === 'magic' ? 'Sign In with Link' : 'Verify Account'}
          <CheckCircle2 size={20} />
        </button>

        <div className="flex flex-col gap-2">
          {timer > 0 ? (
            <p className="text-slate-500 text-sm">Resend code in {timer}s</p>
          ) : (
            <button 
              onClick={() => setTimer(60)}
              className="text-cyan-400 text-sm font-medium hover:text-cyan-300 flex items-center justify-center gap-2 transition-colors"
            >
              <RefreshCw size={14} />
              Resend Code
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}

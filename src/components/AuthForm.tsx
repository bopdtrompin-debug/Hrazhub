import { useState } from 'react';
import { Mail, X, Loader2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface AuthFormProps {
  onClose: () => void;
  onSubmit: (email: string, method: 'magic' | 'manual') => void;
}

export function AuthForm({ onClose, onSubmit }: AuthFormProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [method, setMethod] = useState<'magic' | 'manual'>('magic');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onSubmit(email, method);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onClose} />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl overflow-hidden"
      >
        {/* Glow effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-cyan-500/20 blur-3xl -z-10" />

        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-cyan-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-cyan-500/20">
            <Mail className="text-cyan-400" size={32} />
          </div>
          <h2 className="text-2xl font-bold">Welcome back</h2>
          <p className="text-slate-400 mt-2">Enter your email to access HrazHub</p>
        </div>

        <div className="flex bg-slate-800/50 p-1 rounded-xl mb-6">
          <button 
            onClick={() => setMethod('magic')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${method === 'magic' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Magic Link
          </button>
          <button 
            onClick={() => setMethod('manual')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${method === 'manual' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'}`}
          >
            OTP Code
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1.5 ml-1">Email Address</label>
            <div className="relative">
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3.5 pl-11 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all text-white placeholder:text-slate-500"
              />
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 group"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                {method === 'magic' ? 'Send Link' : 'Send Code'}
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-slate-500">
          By continuing, you agree to our <a href="#" className="underline hover:text-cyan-400">Terms of Service</a>.
        </p>
      </motion.div>
    </div>
  );
}

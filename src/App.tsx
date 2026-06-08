import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AuthForm } from './components/AuthForm';
import { Dashboard } from './components/Dashboard';
import { VerificationOverlay } from './components/VerificationOverlay';

function App() {
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [verifyingInfo, setVerifyingInfo] = useState<{ email: string, method: 'magic' | 'manual' } | null>(null);

  const handleLogin = (email: string, method: 'magic' | 'manual') => {
    setVerifyingInfo({ email, method });
  };

  const confirmVerification = () => {
    if (verifyingInfo) {
      setUser({ email: verifyingInfo.email });
      setVerifyingInfo(null);
      setShowAuth(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-cyan-500/30">
      <Navbar 
        user={user} 
        onLogout={handleLogout} 
        onAuthClick={() => setShowAuth(true)} 
      />
      
      <main>
        {!user ? (
          <>
            <Hero onGetStarted={() => setShowAuth(true)} />
            {showAuth && (
              <AuthForm 
                onClose={() => setShowAuth(false)} 
                onSubmit={handleLogin}
              />
            )}
          </>
        ) : (
          <Dashboard user={user} />
        )}
      </main>

      {verifyingInfo && (
        <VerificationOverlay 
          email={verifyingInfo.email}
          method={verifyingInfo.method}
          onConfirm={confirmVerification}
          onCancel={() => setVerifyingInfo(null)}
        />
      )}

      <footer className="py-12 border-t border-slate-800/50 mt-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center font-bold">H</div>
            <span className="text-xl font-bold tracking-tight">HrazHub</span>
          </div>
          <p className="text-slate-400 text-sm">© 2024 HrazHub. All rights reserved.</p>
          <div className="flex gap-6 text-slate-400 text-sm">
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

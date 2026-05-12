import { motion } from "motion/react";
import { Github, Mail, Chrome, ArrowRight, ShieldCheck } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { ROUTES } from "../constants";
import { signInWithGoogle } from "../lib/firebase";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

export default function LoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
      navigate(ROUTES.DASHBOARD);
    } catch (err: any) {
      setError(err.message || "Failed to authenticate.");
    }
  };

  const providers = [
    { name: "Google", icon: Chrome, color: "hover:bg-white/10", onClick: handleGoogleSignIn },
    { name: "GitHub", icon: Github, color: "hover:bg-white/10", onClick: () => {} },
  ];

  return (
    <div className="relative min-h-screen bg-primary-bg flex items-center justify-center p-6 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-accent-purple/10 via-transparent to-accent-cyan/10 blur-[150px]" />
        <motion.div 
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full border border-white/5 opacity-20"
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md glass-panel rounded-[2.5rem] p-10 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-purple to-accent-cyan" />
        
        <div className="flex flex-col items-center mb-10">
          <Logo className="w-16 h-16 mb-6 glow-purple" />
          <h1 className="text-3xl font-bold tracking-tighter italic serif text-white">Neural Portal</h1>
          <p className="text-slate-500 text-sm mt-2">Initialize your operative credentials.</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 ml-2">Email Address</label>
            <input 
              type="email" 
              placeholder="operative@neuroforge.ai"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-accent-purple/30 transition-all text-sm"
            />
          </div>

          <Button 
            className="w-full h-14 rounded-2xl text-lg font-bold group"
          >
            Continue with Email
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-primary-bg px-4 text-[10px] uppercase tracking-widest text-slate-600 font-bold">Neural Auth Proxies</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {providers.map((p) => (
              <button 
                key={p.name}
                onClick={p.onClick}
                className={`flex items-center justify-center gap-3 bg-white/5 border border-white/10 rounded-2xl py-4 transition-all ${p.color}`}
              >
                <p.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{p.name}</span>
              </button>
            ))}
          </div>

          {error && <p className="text-red-500 text-[10px] text-center mt-4 font-bold">{error}</p>}
          
          <p className="text-center text-xs text-slate-500 mt-6 font-medium">
            New to the Forge?{" "}
            <Link to={ROUTES.SIGNUP} className="text-accent-purple hover:underline decoration-accent-purple/30 underline-offset-4">
              Initialize Profile
            </Link>
          </p>
        </div>

        <div className="mt-10 pt-8 border-t border-white/5 flex items-center justify-center gap-3 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
           <ShieldCheck className="w-4 h-4 text-accent-cyan" />
           Secure Neural Link SSL (256-bit)
        </div>
      </motion.div>
    </div>
  );
}

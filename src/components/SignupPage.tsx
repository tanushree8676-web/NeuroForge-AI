import { motion } from "motion/react";
import { Chrome, ArrowRight, ShieldCheck, UserPlus, KeyRound, Mail } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { ROUTES } from "../constants";
import { signInWithGoogle } from "../lib/firebase";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

export default function SignupPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const handleGoogleSignUp = async () => {
    try {
      await signInWithGoogle();
      navigate(ROUTES.DASHBOARD);
    } catch (err: any) {
      setError(err.message || "Failed to initialize neural profile.");
    }
  };

  return (
    <div className="relative min-h-screen bg-primary-bg flex items-center justify-center p-6 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-tr from-accent-cyan/10 via-transparent to-accent-lavender/10 blur-[150px]" />
        <motion.div 
          animate={{ 
            rotate: [360, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full border border-white/5 opacity-10"
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-panel rounded-[2.5rem] p-10 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-cyan to-accent-lavender" />
        
        <div className="flex flex-col items-center mb-10">
          <div className="relative mb-6">
            <Logo className="w-16 h-16 glow-cyan" />
            <motion.div 
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-1 -right-1"
            >
              <UserPlus className="w-5 h-5 text-accent-cyan" />
            </motion.div>
          </div>
          <h1 className="text-3xl font-bold tracking-tighter italic serif text-white">Join the Forge</h1>
          <p className="text-slate-500 text-sm mt-2">Initialize your unique neural signature.</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 ml-2 text-glow-cyan">Full Name</label>
            <div className="relative">
               <UserPlus className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
               <input 
                type="text" 
                placeholder="Agent Smith"
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 outline-none focus:ring-2 focus:ring-accent-cyan/30 transition-all text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 ml-2">Email Address</label>
            <div className="relative">
               <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
               <input 
                type="email" 
                placeholder="operative@neuroforge.ai"
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 outline-none focus:ring-2 focus:ring-accent-cyan/30 transition-all text-sm"
              />
            </div>
          </div>

          <div className="space-y-2 pb-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 ml-2">Neural Key (Password)</label>
            <div className="relative">
               <KeyRound className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
               <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 outline-none focus:ring-2 focus:ring-accent-cyan/30 transition-all text-sm"
              />
            </div>
          </div>

          <Button 
            className="w-full h-14 rounded-2xl text-lg font-bold group bg-gradient-to-r from-accent-cyan/20 to-accent-lavender/20 border-accent-cyan/30 hover:border-accent-cyan/60"
          >
            Create Profile
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-primary-bg px-4 text-[10px] uppercase tracking-widest text-slate-600 font-bold">Rapid Initialization</span>
            </div>
          </div>

          <button 
            onClick={handleGoogleSignUp}
            className="w-full flex items-center justify-center gap-3 bg-white/5 border border-white/10 rounded-2xl py-4 hover:bg-white/10 transition-all"
          >
            <Chrome className="w-5 h-5" />
            <span className="text-sm font-medium">Continue with Neural Google</span>
          </button>

          {error && <p className="text-red-500 text-[10px] text-center mt-4 font-bold">{error}</p>}
          
          <p className="text-center text-xs text-slate-500 mt-6 font-medium">
            Already have a profile?{" "}
            <Link to={ROUTES.LOGIN} className="text-accent-cyan hover:underline decoration-accent-cyan/30 underline-offset-4">
              Enter Neural Portal
            </Link>
          </p>
        </div>

        <div className="mt-10 pt-8 border-t border-white/5 flex items-center justify-center gap-3 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
           <ShieldCheck className="w-4 h-4 text-accent-cyan" />
           Verified Secure Node
        </div>
      </motion.div>
    </div>
  );
}

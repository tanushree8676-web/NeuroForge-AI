import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Navbar } from "./Navbar";
import { Button } from "./Button";
import { Logo } from "./Logo";
import { 
  Zap, 
  Code2, 
  MessageSquare, 
  Sparkles, 
  Shield, 
  Cpu,
  ArrowRight,
  Github,
  Globe
} from "lucide-react";

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (heroRef.current) {
      gsap.fromTo(heroRef.current.querySelectorAll(".gsap-fade"), 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power4.out" }
      );
    }
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-accent-purple/30">
      <Navbar />
      
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden -z-10 bg-[#070B14]">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-purple/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent-cyan/10 rounded-full blur-[120px] animate-pulse delay-500" />
      </div>

      <main ref={heroRef}>
        {/* Hero Section */}
        <section className="relative pt-40 pb-20 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <div className="gsap-fade inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-accent-cyan mb-8">
              <Sparkles className="w-3 h-3" />
              <span>Next Generation AI Computing</span>
            </div>
            
            <h1 className="gsap-fade text-5xl md:text-8xl font-bold mb-8 tracking-tighter leading-[1.1]">
              Forge the Future <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-purple via-accent-cyan to-accent-blue">
                With Intelligence.
              </span>
            </h1>

            <p className="gsap-fade text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
              NeuroForge AI brings the power of state-of-the-art open models to your fingertips. 
              Generate content, code, and insights without the premium price tag.
            </p>

            <div className="gsap-fade flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="group">
                Get Started Free
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="secondary" size="lg">
                <Github className="w-4 h-4 mr-2" />
                Waitlist
              </Button>
            </div>
          </div>
        </section>

        {/* Feature Bento Grid */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Feature 1: AI Chat */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="md:col-span-2 glass-panel rounded-3xl p-8 overflow-hidden relative group"
              >
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-accent-purple/20 rounded-xl flex items-center justify-center mb-6">
                    <MessageSquare className="text-accent-purple w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 italic serif">Intelligent Discourse</h3>
                  <p className="text-slate-400 leading-relaxed max-w-sm">
                    Engage with models that understand context, nuance, and your unique creative voice.
                  </p>
                </div>
                <div className="absolute right-[-10%] bottom-[-20%] w-[60%] opacity-20 group-hover:opacity-40 transition-opacity">
                  <Logo className="w-full h-auto" />
                </div>
              </motion.div>

              {/* Feature 2: Code Engine */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="glass-panel rounded-3xl p-8 relative group"
              >
                <div className="w-12 h-12 bg-accent-cyan/20 rounded-xl flex items-center justify-center mb-6">
                  <Code2 className="text-accent-cyan w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Neural Coding</h3>
                <p className="text-slate-400">
                  Write, debug, and optimize code across 50+ languages with neural-enhanced precision.
                </p>
              </motion.div>

              {/* Grid Continued */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="glass-panel rounded-3xl p-8"
              >
                <div className="w-12 h-12 bg-accent-blue/20 rounded-xl flex items-center justify-center mb-6">
                  <Cpu className="text-accent-blue w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-4 tracking-tighter">Model Freedom</h3>
                <p className="text-slate-400">
                  Switch between 10+ open-source models optimized for specific task profiles.
                </p>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5 }}
                className="md:col-span-2 glass-panel rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-center"
              >
                <div className="flex-1">
                  <div className="w-12 h-12 bg-accent-lavender/20 rounded-xl flex items-center justify-center mb-6">
                    <Shield className="text-accent-lavender w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 uppercase tracking-[0.2em] text-xs opacity-60">Zero Data Trust</h3>
                  <p className="text-slate-400">
                    Your data is never used to train global models. Neural encryption keeps your insights private.
                  </p>
                </div>
                <div className="flex-1 w-full bg-secondary-bg/50 rounded-2xl p-6 border border-white/5">
                   <div className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="h-4 bg-white/10 rounded-full w-full overflow-hidden">
                          <motion.div 
                            initial={{ x: "-100%" }}
                            animate={{ x: "100%" }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                            className="w-[30%] h-full bg-gradient-to-r from-transparent via-accent-purple/40 to-transparent"
                          />
                        </div>
                      ))}
                   </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Global Reach Section */}
        <section className="py-20 border-t border-white/5 bg-secondary-bg/20">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12 text-center md:text-left">
            <div className="flex-1">
              <h2 className="text-4xl font-bold mb-6">Global Intelligence Rail</h2>
              <p className="text-slate-400 mb-8 max-w-lg">
                NeuroForge utilizes a distributed edge-inference network to deliver low-latency AI responses anywhere on the planet.
              </p>
              <div className="flex items-center justify-center md:justify-start gap-8 opacity-50">
                <Globe className="w-12 h-12" />
                <Zap className="w-12 h-12" />
                <Github  className="w-12 h-12" />
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="aspect-square glass-panel rounded-full p-12 relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/20 to-transparent blur-3xl" />
                <Logo className="w-32 h-32 animate-float" />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-6">
          <div className="max-w-4xl mx-auto glass-panel rounded-[3rem] p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent-purple/10 to-accent-cyan/10" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tighter">Ready to enter the forge?</h2>
              <p className="text-slate-400 mb-12 text-lg">Join 10,000+ early adopters building the future of intelligence.</p>
              <Button size="lg" className="px-12">Claim Early Access</Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5 text-center px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Logo className="w-8 h-8" />
            <span className="font-bold">NeuroForge AI</span>
          </div>
          <p className="text-slate-500 text-sm italic serif">Crafted with neural precision in Neo-Tokyo © 2026</p>
          <div className="flex gap-6 text-slate-400 text-sm uppercase tracking-[0.1em]">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

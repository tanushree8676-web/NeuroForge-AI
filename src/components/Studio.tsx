import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  FileText, 
  Twitter, 
  Linkedin, 
  Youtube, 
  Mail, 
  Search, 
  Sparkles,
  ArrowRight,
  Copy,
  LayoutDashboard,
  MessageSquare,
  Code2
} from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { NAV_LINKS, ROUTES } from "../constants";
import { GoogleGenAI } from "@google/genai";

const TOOLS = [
  { id: "blog", name: "Blog Post", icon: FileText, color: "text-accent-cyan", bg: "bg-accent-cyan/10", prompt: "Write a high-converting blog post about..." },
  { id: "tweet", name: "Twitter Thread", icon: Twitter, color: "text-accent-blue", bg: "bg-accent-blue/10", prompt: "Create an engaging twitter thread about..." },
  { id: "linkedin", name: "LinkedIn Post", icon: Linkedin, color: "text-accent-purple", bg: "bg-accent-purple/10", prompt: "Write a professional LinkedIn post about..." },
  { id: "youtube", name: "Video Script", icon: Youtube, color: "text-accent-lavender", bg: "bg-accent-lavender/10", prompt: "Write a YouTube script for a video titled..." },
  { id: "email", name: "Cold Email", icon: Mail, color: "text-white", bg: "bg-white/10", prompt: "Write a personalized cold email targeting..." },
  { id: "seo", name: "SEO Article", icon: Search, color: "text-accent-cyan", bg: "bg-accent-cyan/10", prompt: "Write an SEO optimized article for the keyword..." },
];

export default function Studio() {
  const [selectedTool, setSelectedTool] = useState(TOOLS[0]);
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setResult("");

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `${selectedTool.prompt}\n\nSubject: ${prompt}`,
        config: {
          systemInstruction: "You are a professional content synthesizer. Output high-quality, engaging content based on the user's request. Format with markdown if necessary.",
        }
      });

      setResult(response.text || "Neural synthesis returned no data.");
    } catch (error) {
      console.error(error);
      setResult("Error: Neural synthesis failed. Check your API key in Settings > Secrets.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex h-screen bg-primary-bg overflow-hidden text-slate-200">
      {/* Sidebar - Shared pattern */}
       <aside className="hidden lg:flex w-64 flex-col border-r border-white/5 glass-panel">
        <div className="p-6 flex items-center gap-2">
          <Logo className="w-8 h-8" />
          <span className="font-bold text-lg">NeuroForge</span>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2">
          {NAV_LINKS.map(link => (
            <a 
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors text-sm font-medium ${
                link.href === ROUTES.STUDIO ? "bg-white/5 text-white" : "text-slate-400"
              }`}
            >
               {link.label === "Dashboard" && <LayoutDashboard className="w-5 h-5" />}
               {link.label === "AI Chat" && <MessageSquare className="w-5 h-5" />}
               {link.label === "Content Studio" && <FileText className="w-5 h-5" />}
               {link.label === "Code Engine" && <Code2 className="w-5 h-5" />}
               {link.label}
            </a>
          ))}
        </nav>
      </aside>

      {/* Main Studio Area */}
      <main className="flex-1 overflow-y-auto px-8 py-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <header className="mb-12">
            <h1 className="text-4xl font-bold tracking-tighter mb-4 italic serif">Neural Content Studio</h1>
            <p className="text-slate-400 text-lg">Select a specialized module to synthesize high-fidelity content.</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Tools Selector and Input */}
            <div className="lg:col-span-1 space-y-8">
              <div className="grid grid-cols-2 gap-4">
                {TOOLS.map((tool) => (
                  <button
                    key={tool.id}
                    onClick={() => setSelectedTool(tool)}
                    className={`p-4 rounded-2xl border transition-all text-left group ${
                      selectedTool.id === tool.id 
                        ? "bg-white/5 border-accent-purple scale-[1.02]" 
                        : "bg-transparent border-white/5 hover:border-white/20"
                    }`}
                  >
                    <div className={`p-2 rounded-lg w-fit mb-3 ${tool.bg} ${tool.color}`}>
                      <tool.icon className="w-5 h-5" />
                    </div>
                    <div className="text-sm font-bold truncate">{tool.name}</div>
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Neural Input</label>
                <div className="glass-panel p-4 rounded-3xl">
                  <textarea
                    rows={6}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Enter your topic, keywords, or raw data..."
                    className="w-full bg-transparent border-none focus:ring-0 text-sm resize-none"
                  />
                  <Button 
                    onClick={handleGenerate}
                    isLoading={isGenerating}
                    disabled={!prompt.trim()}
                    className="w-full mt-4 group"
                  >
                    Synthesize Content
                    <Sparkles className="w-4 h-4 ml-2 group-hover:rotate-12 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Output Area */}
            <div className="lg:col-span-2">
              <div className="glass-panel min-h-[500px] rounded-[2rem] flex flex-col overflow-hidden">
                <div className="px-8 py-4 border-b border-white/10 flex items-center justify-between bg-white/5">
                   <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${isGenerating ? "bg-accent-cyan animate-ping" : "bg-accent-lavender"}`} />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Synthesized Output</span>
                   </div>
                   <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(result)}>
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </Button>
                   </div>
                </div>
                <div className="flex-1 p-10 overflow-y-auto font-mono text-sm leading-relaxed text-slate-300">
                  {result ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                       {result}
                    </motion.div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-600 italic">
                       {isGenerating ? "Synthesizing neural pathways..." : "Waiting for neural synthesis input..."}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

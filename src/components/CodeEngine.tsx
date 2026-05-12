import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Code2, 
  Terminal, 
  Play, 
  Copy, 
  RefreshCcw, 
  Layers,
  LayoutDashboard,
  MessageSquare,
  FileText
} from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { NAV_LINKS, ROUTES } from "../constants";
import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-python";
import { GoogleGenAI } from "@google/genai";

export default function CodeEngine() {
  const [codePrompt, setCodePrompt] = useState("");
  const [outputCode, setOutputCode] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [language, setLanguage] = useState("typescript");

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

  useEffect(() => {
    Prism.highlightAll();
  }, [outputCode]);

  const handleForgeCode = async () => {
    if (!codePrompt.trim()) return;
    setIsGenerating(true);
    setOutputCode("");

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: `Generate high-quality ${language} code for: ${codePrompt}. Provide ONLY the code. No markdown code blocks, just raw code.`,
        config: {
          systemInstruction: "You are a professional software engineer. Output clean, efficient, and well-documented code. Do not include triple backticks or explanations unless specifically asked. Just the source code.",
        }
      });

      setOutputCode(response.text || "// Neural code synthesis returned no data.");
    } catch (error) {
      console.error(error);
      setOutputCode("// Error: Neural code synthesis failed. Ensure API key is configured.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex h-screen bg-primary-bg overflow-hidden text-slate-200">
      {/* Sidebar */}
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
                link.href === ROUTES.CODE ? "bg-white/5 text-white" : "text-slate-400"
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

      {/* Main Terminal Area */}
      <main className="flex-1 flex flex-col">
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 glass-panel backdrop-blur-md">
           <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                 <Terminal className="w-4 h-4 text-accent-cyan" />
                 <span className="text-sm font-bold uppercase tracking-wider text-white">Neural Code Engine v2.0</span>
              </div>
              <div className="h-4 w-[1px] bg-white/10" />
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent border-none text-xs font-bold text-slate-400 focus:ring-0 cursor-pointer hover:text-white transition-colors"
              >
                <option value="typescript" className="bg-primary-bg">TypeScript</option>
                <option value="javascript" className="bg-primary-bg">JavaScript</option>
                <option value="python" className="bg-primary-bg">Python</option>
                <option value="rust" className="bg-primary-bg">Rust</option>
                <option value="go" className="bg-primary-bg">Go</option>
              </select>
           </div>
           <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(outputCode)}>
                 <Copy className="w-4 h-4 mr-2" />
                 Copy Code
              </Button>
              <Button size="sm" onClick={handleForgeCode} isLoading={isGenerating}>
                 <Play className="w-4 h-4 mr-2" />
                 Forge Output
              </Button>
           </div>
        </header>

        <div className="flex-1 flex">
           {/* Editor Input */}
           <div className="w-1/3 border-r border-white/5 p-6 bg-primary-bg/30">
              <div className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-4 px-2">Prompt Specification</div>
              <textarea
                value={codePrompt}
                onChange={(e) => setCodePrompt(e.target.value)}
                placeholder="Describe the algorithm, component, or utility you want to forge..."
                className="w-full h-[calc(100vh-250px)] bg-transparent border-none focus:ring-0 text-sm font-mono leading-relaxed resize-none placeholder:text-slate-700"
              />
           </div>

           {/* Editor Output */}
           <div className="flex-1 bg-[#011627] overflow-y-auto p-0 relative">
              <div className="sticky top-0 left-0 right-0 h-8 flex items-center gap-1.5 px-4 bg-white/5 border-b border-white/5 z-10">
                 <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                 <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                 <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                 <span className="ml-4 text-[10px] font-mono text-slate-500 tracking-tighter">output.{language === 'typescript' ? 'ts' : language === 'python' ? 'py' : 'js'}</span>
              </div>
              <pre className="p-8 m-0 min-h-full">
                <code className={`language-${language}`}>
                  {outputCode || "// Neural path initialized. Awaiting specification..."}
                </code>
              </pre>
              {isGenerating && (
                <div className="absolute inset-0 bg-accent-purple/5 animate-pulse pointer-events-none" />
              )}
           </div>
        </div>
      </main>
    </div>
  );
}

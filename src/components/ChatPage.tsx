import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, 
  User, 
  Bot, 
  Sparkles, 
  Plus, 
  History, 
  Settings, 
  MoreVertical, 
  Copy, 
  RotateCcw,
  Lightbulb,
  X,
  ChevronRight
} from "lucide-react";
import { Button } from "./Button";
import { Logo } from "./Logo";
import { MODELS } from "../constants";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Message {
  role: "user" | "assistant";
  content: string;
  id: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState(MODELS[0].id);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const generateSuggestions = async (lastAssistantMessage: string) => {
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ 
            role: "user", 
            content: `Based on the following AI response, provide exactly 3-4 short, relevant follow-up questions or prompts the user might want to ask. Return them as a simple list. Response: "${lastAssistantMessage}"` 
          }],
          model: "gemini-2.0-flash",
        }),
      });

      if (!response.ok) return;
      const reader = response.body?.getReader();
      if (!reader) return;

      const decoder = new TextDecoder();
      let text = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        const lines = chunk.split("\n\n");
        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data === "[DONE]") break;
            try {
              const { text: chunkText } = JSON.parse(data);
              text += chunkText;
            } catch (e) {}
          }
        }
      }
      
      const lines = text.split("\n")
        .map(l => l.replace(/^[0-9*.-]\s*/, "").trim())
        .filter(l => l.length > 5)
        .slice(0, 4);
      
      setSuggestions(lines);
    } catch (error) {
      console.error("Failed to generate suggestions", error);
    }
  };

  const handleSend = async (overrideInput?: string) => {
    const textToSend = overrideInput || input;
    if (!textToSend.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: textToSend, id: Date.now().toString() };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setSuggestions([]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({
            role: m.role === "user" ? "user" : "assistant",
            content: m.content
          })),
          model: selectedModel,
        }),
      });

      if (!response.ok) throw new Error("Neural link failure");
      
      const reader = response.body?.getReader();
      if (!reader) return;

      let assistantMessage: Message = { role: "assistant", content: "", id: (Date.now() + 1).toString() };
      setMessages(prev => [...prev, assistantMessage]);

      const decoder = new TextDecoder();
      let fullContent = "";
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value);
        const lines = chunk.split("\n\n");
        
        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data === "[DONE]") {
              // Generate follow-up suggestions after full response
              generateSuggestions(fullContent);
              break;
            }
            try {
              const { text } = JSON.parse(data);
              fullContent += text;
              setMessages(prev => [
                ...prev.slice(0, -1),
                { ...assistantMessage, content: fullContent }
              ]);
            } catch (e) {}
          }
        }
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [
        ...prev,
        { role: "assistant", content: "Error: Neural link disrupted. Ensure your API key is configured correctly in Settings > Secrets.", id: "error" }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-primary-bg overflow-hidden text-slate-200">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-72 flex-col border-r border-white/5 glass-panel">
        <div className="p-6 flex items-center gap-2">
          <Logo className="w-8 h-8" />
          <span className="font-bold text-lg">NeuroForge</span>
        </div>
        
        <div className="px-4 mb-6">
          <Button variant="secondary" className="w-full justify-start gap-2" size="sm">
            <Plus className="w-4 h-4" />
            New Chat
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 space-y-2">
          <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 px-2">History</div>
          {[1, 2, 3].map(i => (
            <button key={i} className="w-full text-left p-3 rounded-xl hover:bg-white/5 text-sm truncate transition-colors">
              Neural Network Architecture Analysis {i}
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 cursor-pointer transition-colors">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold truncate text-white">Neural User</div>
              <div className="text-[10px] text-accent-cyan font-bold uppercase tracking-tighter">Pro Operative</div>
            </div>
            <Settings className="w-4 h-4 text-slate-500" />
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative min-w-0">
        {/* Chat Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 glass-panel backdrop-blur-md z-10">
          <div className="flex items-center gap-4">
            <select 
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-accent-purple"
            >
              {MODELS.map(model => (
                <option key={model.id} value={model.id} className="bg-primary-bg">{model.name}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setIsPanelOpen(!isPanelOpen)} className={isPanelOpen ? "text-accent-cyan" : ""}>
              <Lightbulb className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm"><History className="w-4 h-4" /></Button>
            <Button variant="ghost" size="sm"><MoreVertical className="w-4 h-4" /></Button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          {/* Messages List */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-8 space-y-8 scroll-smooth no-scrollbar">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-40 mix-blend-lighten">
                <Logo className="w-20 h-20 mb-6 grayscale opacity-20" />
                <h2 className="text-2xl font-bold mb-2 italic serif">How can I assist your Forge?</h2>
                <p className="text-sm max-w-sm">Neural link established. Ready for computation and creative synthesis.</p>
              </div>
            ) : (
              messages.map((message) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={message.id}
                  className={`flex gap-4 max-w-4xl mx-auto w-full ${message.role === "assistant" ? "" : "flex-row-reverse"}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${
                    message.role === "assistant" ? "bg-accent-purple/20 text-accent-purple border border-accent-purple/20" : "bg-white/10 text-white border border-white/10"
                  }`}>
                    {message.role === "assistant" ? <Bot className="w-6 h-6" /> : <User className="w-6 h-6" />}
                  </div>
                  <div className={`flex flex-col gap-2 max-w-[80%] ${message.role === "assistant" ? "" : "items-end"}`}>
                    <div className={`p-4 rounded-2xl ${
                      message.role === "assistant" ? "bg-white/5 border border-white/10" : "bg-accent-blue/20 border border-accent-blue/20"
                    }`}>
                      <div className="prose prose-invert prose-sm max-w-none">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {message.content}
                        </ReactMarkdown>
                      </div>
                    </div>
                    {message.role === "assistant" && (
                      <div className="flex gap-2">
                        <button title="Copy" className="p-1.5 hover:bg-white/5 rounded-lg text-slate-500 transition-colors"><Copy className="w-3 h-3" /></button>
                        <button title="Retry" className="p-1.5 hover:bg-white/5 rounded-lg text-slate-500 transition-colors"><RotateCcw className="w-3 h-3" /></button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))
            )}
            {isLoading && messages[messages.length-1]?.role !== "assistant" && (
              <div className="flex gap-4 max-w-4xl mx-auto w-full">
                <div className="w-10 h-10 rounded-xl bg-accent-purple/20 text-accent-purple flex items-center justify-center animate-pulse">
                  <Bot className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1">
                  <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-accent-purple rounded-full" />
                  <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-accent-purple rounded-full" />
                  <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-accent-purple rounded-full" />
                </div>
              </div>
            )}
          </div>

          {/* Right Panel - Suggestions */}
          <AnimatePresence>
            {isPanelOpen && (
              <motion.aside
                initial={{ x: 300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 300, opacity: 0 }}
                className="w-80 border-l border-white/5 bg-black/20 backdrop-blur-sm flex flex-col hidden xl:flex"
              >
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-accent-cyan" />
                    <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Suggestions</span>
                  </div>
                  <button onClick={() => setIsPanelOpen(false)} className="text-slate-500 hover:text-white transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {suggestions.length > 0 ? (
                    <div className="space-y-3">
                      {suggestions.map((suggestion, idx) => (
                        <motion.button
                          key={idx}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          onClick={() => handleSend(suggestion)}
                          className="w-full text-left p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-accent-purple/40 hover:bg-accent-purple/5 transition-all text-xs group flex items-start gap-3"
                        >
                          <ChevronRight className="w-3 h-3 mt-0.5 text-accent-purple opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                          <span className="group-hover:text-white text-slate-400 transition-colors">{suggestion}</span>
                        </motion.button>
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center p-6 opacity-30">
                      <Lightbulb className="w-12 h-12 mb-4" />
                      <p className="text-[10px] uppercase tracking-wide font-bold">Neural insights will appear after the AI responds</p>
                    </div>
                  )}
                </div>

                <div className="p-6 border-t border-white/5">
                  <div className="rounded-2xl bg-accent-purple/10 border border-accent-purple/20 p-4">
                    <h4 className="text-xs font-bold text-accent-lavender mb-1">Elite Neural Protocol</h4>
                    <p className="text-[10px] text-slate-500 leading-relaxed font-medium">Suggestions are synthesized based on your conversation context using the Forge model.</p>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>
        </div>

        {/* Input Area */}
        <div className="p-6 bg-gradient-to-t from-primary-bg via-primary-bg to-transparent">
          <div className="max-w-4xl mx-auto relative group">
            <div className="absolute inset-0 bg-accent-purple/5 blur-2xl rounded-3xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
            <div className="relative glass-panel rounded-2xl p-2 flex items-end gap-2 pr-4">
              <textarea
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Send a message to NeuroForge..."
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-3 px-4 resize-none min-h-[52px] max-h-60"
              />
              <div className="p-2">
                <Button 
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isLoading}
                  size="sm"
                  className="rounded-xl w-10 h-10 p-0"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-center gap-4 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
              <span className="flex items-center gap-1"><Sparkles className="w-3 h-3 text-accent-cyan" /> ₹ 2,400 Credits Left</span>
              <span>•</span>
              <span>NeuroForge AI can make mistakes. Verify critical info.</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

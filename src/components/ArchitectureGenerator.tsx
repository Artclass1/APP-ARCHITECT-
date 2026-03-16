import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Download, Sparkles, RefreshCw, ArrowLeft, Copy } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { GoogleGenAI } from '@google/genai';
import { toast } from 'sonner';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const LOADING_STEPS = [
  "Analyzing project requirements...",
  "Designing system architecture...",
  "Selecting optimal tech stack...",
  "Structuring database schemas...",
  "Planning deployment pipelines...",
  "Finalizing architecture report..."
];

export default function ArchitectureGenerator({ onBack }: { onBack: () => void }) {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [prompt]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isGenerating) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % LOADING_STEPS.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setError(null);
    setReport(null);
    setLoadingStep(0);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: `The user wants to build the following project: "${prompt}".
        
        Create a comprehensive, production-ready software architecture plan and deployment guide.
        
        Format the output as a highly professional, clean Markdown document.
        Include the following sections:
        1. # Executive Summary (Brief overview of the project and goals)
        2. # System Architecture (High-level design, components, data flow)
        3. # Tech Stack Selection (Frontend, Backend, Database, Infrastructure - explain WHY)
        4. # Data Models / Database Schema (Key entities and relationships)
        5. # API Design (Key REST/GraphQL endpoints or services)
        6. # Deployment Strategy (Docker, CI/CD, Cloud Provider steps)
        
        Make it detailed, practical, and ready to be handed to an engineering team.`,
        config: {
          systemInstruction: "You are an elite software architect and technical lead. You design scalable, modern, and minimal systems. Your writing is concise, professional, and highly technical.",
          temperature: 0.7,
        }
      });

      if (response.text) {
        setReport(response.text);
        toast.success('Architecture plan generated successfully!');
      } else {
        throw new Error("Failed to generate report.");
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred while generating the architecture plan. Please try again.");
      toast.error('Failed to generate plan.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!report) return;
    const blob = new Blob([report], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'architecture-plan.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('File downloaded!');
  };

  const handleCopy = () => {
    if (!report) return;
    navigator.clipboard.writeText(report);
    toast.success('Copied to clipboard!');
  };

  const handleReset = () => {
    setReport(null);
    setPrompt('');
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white/20">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 p-6 flex justify-between items-center z-50 bg-gradient-to-b from-black to-transparent pointer-events-none">
        <div className="flex items-center gap-6 pointer-events-auto">
          <button onClick={onBack} className="text-white/50 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="font-serif text-xl tracking-[0.2em] uppercase">
            Architeq
          </div>
        </div>
        {report && (
          <button 
            onClick={handleReset}
            className="pointer-events-auto text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors flex items-center gap-2"
          >
            <RefreshCw className="w-3 h-3" />
            New Project
          </button>
        )}
      </header>

      <main className="pt-32 pb-24 px-6 md:px-12 max-w-5xl mx-auto min-h-screen flex flex-col">
        <AnimatePresence mode="wait">
          {!report && !isGenerating && (
            <motion.div 
              key="input-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex flex-col justify-center max-w-3xl mx-auto w-full"
            >
              <h1 className="font-serif text-5xl md:text-7xl font-light tracking-tight leading-tight mb-6">
                Design your next <br />
                <span className="italic text-white/70">masterpiece.</span>
              </h1>
              <p className="text-white/50 text-lg mb-12 font-light max-w-xl">
                Describe your project idea. Our AI architect will synthesize a comprehensive, production-ready technical blueprint.
              </p>

              <div className="relative group">
                <textarea
                  ref={textareaRef}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., A real-time collaborative whiteboard app for remote teams..."
                  className="w-full bg-transparent border-b border-white/20 pb-4 text-xl md:text-2xl font-light placeholder:text-white/20 focus:outline-none focus:border-white transition-colors resize-none overflow-hidden"
                  rows={1}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleGenerate();
                    }
                  }}
                />
                
                <div className="mt-8 flex justify-between items-center">
                  <div className="text-xs text-white/30 uppercase tracking-widest">
                    Press Enter to generate
                  </div>
                  <button
                    onClick={handleGenerate}
                    disabled={!prompt.trim()}
                    className="flex items-center gap-3 px-6 py-3 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white"
                  >
                    <span className="text-sm font-medium tracking-wide uppercase">Architect</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              {error && (
                <div className="mt-6 text-red-400 text-sm font-light">
                  {error}
                </div>
              )}
            </motion.div>
          )}

          {isGenerating && (
            <motion.div 
              key="loading-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center text-center"
            >
              <div className="relative w-24 h-24 mb-12">
                <div className="absolute inset-0 border border-white/20 rounded-full animate-[spin_4s_linear_infinite]" />
                <div className="absolute inset-2 border border-white/10 rounded-full animate-[spin_3s_linear_infinite_reverse]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white/50 animate-pulse" />
                </div>
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={loadingStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="font-serif text-2xl md:text-3xl text-white/80 italic"
                >
                  {LOADING_STEPS[loadingStep]}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}

          {report && !isGenerating && (
            <motion.div 
              key="report-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6 border-b border-white/10 pb-8">
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/40 mb-4">Generated Blueprint</div>
                  <h2 className="font-serif text-4xl md:text-5xl font-light">Architecture Plan</h2>
                </div>
                
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                    <span className="text-sm font-medium tracking-wide uppercase">Copy</span>
                  </button>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-5 py-3 rounded-full bg-white text-black hover:bg-white/90 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span className="text-sm font-medium tracking-wide uppercase">Download</span>
                  </button>
                </div>
              </div>

              <div className="markdown-body max-w-none">
                <ReactMarkdown>{report}</ReactMarkdown>
              </div>
              
              <div className="mt-24 pt-8 border-t border-white/10 flex justify-center gap-4">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 hover:bg-white/10 transition-all"
                >
                  <Copy className="w-5 h-5" />
                  <span className="text-sm font-medium tracking-wide uppercase">Copy to Clipboard</span>
                </button>
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black hover:bg-white/90 transition-all"
                >
                  <Download className="w-5 h-5" />
                  <span className="text-sm font-medium tracking-wide uppercase">Download Markdown</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

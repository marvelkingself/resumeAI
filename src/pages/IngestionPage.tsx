import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Terminal as TerminalIcon, Bot, User, CheckCircle2, Loader2, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function IngestionPage({ onComplete }: { onComplete: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      role: 'assistant', 
      content: 'System initialized. I am the CrispCV Extraction Agent. Please provide your current resume text or LinkedIn export to begin the parsing sequence.' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractionProgress, setExtractionProgress] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || isProcessing) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsProcessing(true);

    // Simulate AI extraction logic
    setTimeout(() => {
      const assistantMsg: Message = { 
        id: (Date.now() + 1).toString(), 
        role: 'assistant', 
        content: messages.length === 1 
          ? "Payload received. Parsing JSON-compatible blocks... I've identified your Personal Details and 2 Experience blocks. Should I look for more or proceed to the editor?" 
          : "Refined. All experience blocks verified against SWE rubric. Merging to master state."
      };
      setMessages(prev => [...prev, assistantMsg]);
      setIsProcessing(false);
      
      if (messages.length > 2) {
        // Mock finishing extraction
        simulateProgress();
      }
    }, 1500);
  };

  const simulateProgress = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20;
      if (progress >= 100) {
        setExtractionProgress(100);
        clearInterval(interval);
        setTimeout(onComplete, 1000);
      } else {
        setExtractionProgress(progress);
      }
    }, 400);
  };

  return (
    <div className="flex flex-col h-full bg-background relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(var(--color-primary) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      
      {/* Header Info */}
      <div className="border-b border-outline-variant bg-surface-container-low/50 backdrop-blur-md px-margin-desktop py-4 flex justify-between items-center z-10">
        <div className="flex items-center gap-sm">
          <TerminalIcon className="w-5 h-5 text-primary" />
          <h2 className="font-mono text-sm uppercase tracking-[0.2em] font-bold">Ingestion Sequence</h2>
        </div>
        <div className="flex items-center gap-md">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isProcessing ? 'bg-primary animate-pulse' : 'bg-tertiary'}`}></div>
            <span className="font-mono text-[10px] text-on-surface-variant uppercase">{isProcessing ? 'Agent Active' : 'Agent Idle'}</span>
          </div>
          <div className="h-4 w-px bg-outline-variant"></div>
          <span className="font-mono text-[10px] text-on-surface-variant uppercase">Model: Gemini-3-Exp</span>
        </div>
      </div>

      <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-w-[1440px] mx-auto w-full px-margin-desktop gap-gutter py-8 relative">
        {/* Chat Pane */}
        <div className="lg:col-span-8 flex flex-col bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-2xl z-10">
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
            <AnimatePresence>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-4 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-10 h-10 rounded flex items-center justify-center shrink-0 border border-outline-variant ${
                    m.role === 'assistant' ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-high text-on-surface-variant'
                  }`}>
                    {m.role === 'assistant' ? <Bot className="w-6 h-6" /> : <User className="w-6 h-6" />}
                  </div>
                  <div className={`max-w-[80%] rounded-lg px-lg py-md font-sans text-sm leading-relaxed ${
                    m.role === 'assistant' 
                      ? 'bg-surface-container-high text-on-surface border border-outline-variant' 
                      : 'bg-primary text-on-primary font-medium'
                  }`}>
                    {m.role === 'assistant' && <div className="font-mono text-[9px] uppercase tracking-widest mb-1 text-primary-fixed italic font-bold">Agent Response</div>}
                    {m.content}
                  </div>
                </motion.div>
              ))}
              {isProcessing && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
                  <div className="w-10 h-10 rounded flex items-center justify-center shrink-0 bg-primary-container text-on-primary-container border border-outline-variant">
                    <Loader2 className="w-5 h-5 animate-spin" />
                  </div>
                  <div className="bg-surface-container-high text-on-surface-variant border border-outline-variant rounded-lg px-lg py-md font-mono text-xs flex items-baseline gap-2">
                    Processing stream... <span className="blinking-cursor"></span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="p-4 bg-surface-container border-t border-outline-variant relative">
            <div className="flex gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                placeholder="Paste your resume content here..."
                className="flex-1 bg-surface-container-lowest border border-outline-variant rounded p-3 font-mono text-sm text-on-surface placeholder:text-outline-variant focus:outline-none focus:border-primary min-h-[80px] resize-none"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isProcessing}
                className="bg-primary text-on-primary p-4 rounded hover:opacity-90 disabled:opacity-50 transition-all flex flex-col items-center justify-center gap-1 group"
              >
                <Send className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                <span className="font-mono text-[9px] font-bold">SEND</span>
              </button>
            </div>
            <div className="mt-2 flex justify-between items-center px-1">
              <div className="flex gap-4 text-on-surface-variant">
                 <button className="font-mono text-[10px] hover:text-primary transition-colors flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Enhance Prompt
                 </button>
                 <button className="font-mono text-[10px] hover:text-primary transition-colors flex items-center gap-1">
                    [ALT+R] Reset Agent
                 </button>
              </div>
              <div className="font-mono text-[10px] text-on-surface-variant opacity-50 uppercase tracking-widest">
                Press Enter to commit
              </div>
            </div>
          </div>
        </div>

        {/* Status Pane */}
        <div className="lg:col-span-4 flex flex-col gap-6 z-10">
           {/* Extraction Progress */}
           <div className="bg-surface-container border border-outline-variant rounded-xl p-6 shadow-lg">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <h3 className="font-mono text-xs text-on-surface-variant uppercase tracking-widest mb-1">State Merging</h3>
                  <div className="font-headline-sm text-lg font-bold text-on-surface">Data Integration</div>
                </div>
                <div className="font-mono text-xl font-bold text-primary">{Math.round(extractionProgress)}%</div>
              </div>
              <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden border border-outline-variant">
                <motion.div 
                  className="h-full bg-primary" 
                  initial={{ width: 0 }}
                  animate={{ width: `${extractionProgress}%` }}
                ></motion.div>
              </div>
              
              <div className="mt-6 space-y-3">
                 <div className="flex items-center gap-3 text-on-surface-variant font-mono text-xs">
                    <CheckCircle2 className={`w-4 h-4 ${extractionProgress > 20 ? 'text-tertiary' : 'text-outline-variant'}`} />
                    <span>Identity Payload Isolated</span>
                 </div>
                 <div className="flex items-center gap-3 text-on-surface-variant font-mono text-xs">
                    <CheckCircle2 className={`w-4 h-4 ${extractionProgress > 50 ? 'text-tertiary' : 'text-outline-variant'}`} />
                    <span>Experience Blocks Mapped</span>
                 </div>
                 <div className="flex items-center gap-3 text-on-surface-variant font-mono text-xs">
                    <CheckCircle2 className={`w-4 h-4 ${extractionProgress > 80 ? 'text-tertiary' : 'text-outline-variant'}`} />
                    <span>Skill Clusters Categorized</span>
                 </div>
              </div>
           </div>

           {/* Identified Entities (Preview) */}
           <div className="bg-surface-container-low border border-outline-variant rounded-xl p-6 flex-1 shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/2 blur-2xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
              <h3 className="font-mono text-xs text-primary uppercase tracking-widest mb-4">Metadata Monitor</h3>
              <div className="space-y-4">
                 <div className="bg-surface-container-lowest p-3 rounded border border-outline-variant font-mono text-[11px] hover:border-primary transition-colors cursor-default">
                    <div className="text-on-surface-variant mb-1 uppercase tracking-tighter opacity-70">NAME_BUFFER</div>
                    <div className="text-on-surface font-bold">ALEXANDER CHEN</div>
                 </div>
                 <div className="bg-surface-container-lowest p-3 rounded border border-outline-variant font-mono text-[11px] hover:border-primary transition-colors cursor-default">
                    <div className="text-on-surface-variant mb-1 uppercase tracking-tighter opacity-70">ENTITIES_COUNT</div>
                    <div className="text-on-surface flex gap-2">
                       <span className="text-tertiary">#EXPERIENCE: 2</span>
                       <span className="text-primary">#SKILLS: 14</span>
                    </div>
                 </div>
                 <div className="bg-surface-container-lowest p-3 rounded border border-outline-variant font-mono text-[11px] hover:border-primary transition-colors cursor-default">
                    <div className="text-on-surface-variant mb-1 uppercase tracking-tighter opacity-70">OPTIMIZATION_FLAG</div>
                    <div className="text-on-surface text-tertiary flex items-center gap-1 font-bold">
                       <Sparkles className="w-3 h-3" /> LATEX_COMPATIBLE
                    </div>
                 </div>
              </div>
              
              <div className="mt-8">
                 <button 
                  onClick={onComplete}
                  className="w-full py-md px-lg bg-surface-container-highest border border-outline-variant rounded font-mono text-xs text-on-surface-variant hover:text-on-surface hover:bg-outline-variant transition-all hover:border-primary uppercase tracking-widest disabled:opacity-50"
                  disabled={extractionProgress < 100 && messages.length < 3}
                 >
                    Manual Override
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

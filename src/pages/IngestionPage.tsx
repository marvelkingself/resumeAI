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
      <div className="border-b border-white/10 bg-[#020202] px-6 md:px-12 py-4 flex justify-between items-center z-20">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-4 h-4 text-primary" />
          <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-white">Ingestion_Sequence</h2>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${isProcessing ? 'bg-primary animate-pulse' : 'bg-green-500'}`}></div>
            <span className="text-[9px] text-white/30 uppercase tracking-widest">{isProcessing ? 'Agent Active' : 'Agent Idle'}</span>
          </div>
          <span className="text-[9px] text-white/20 uppercase tracking-widest font-mono">LTS v4.2.0</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-w-[1440px] mx-auto w-full px-6 md:px-12 gap-8 lg:gap-12 py-8 relative">
        {/* Chat Pane */}
        <div className="lg:col-span-8 flex flex-col bg-transparent border border-white/10 rounded-none overflow-hidden z-10 h-[500px] lg:h-full">
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 scroll-smooth custom-scrollbar">
            <AnimatePresence>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-6 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                    m.role === 'assistant' ? 'bg-primary border-primary text-black' : 'bg-transparent border-white/20 text-white'
                  }`}>
                    {m.role === 'assistant' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>
                  <div className={`max-w-[85%] rounded-none px-6 py-4 font-sans text-xs md:text-sm leading-relaxed ${
                    m.role === 'assistant' 
                      ? 'bg-transparent text-white/60 border border-white/5 italic' 
                      : 'bg-white/5 text-white border border-white/10'
                  }`}>
                    {m.role === 'assistant' && (
                      <div className="text-[8px] uppercase tracking-[0.2em] mb-2 text-primary font-bold">Extraction_Agent</div>
                    )}
                    {m.content}
                  </div>
                </motion.div>
              ))}
              {isProcessing && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-6">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-primary border border-primary text-black">
                    <Loader2 className="w-4 h-4 animate-spin" />
                  </div>
                  <div className="bg-transparent text-primary border border-primary/20 rounded-none px-6 py-4 font-mono text-[10px] flex items-baseline gap-2">
                    Processing stream... <span className="blinking-cursor w-2 h-4 bg-primary inline-block translate-y-1"></span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="p-6 md:p-8 bg-transparent border-t border-white/10 relative">
            <div className="flex flex-col sm:flex-row gap-4">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                placeholder="Paste payload here..."
                className="flex-1 bg-white/2 border border-white/10 rounded-none p-4 font-mono text-xs text-white placeholder:text-white/10 focus:outline-none focus:border-primary/40 min-h-[60px] md:min-h-[100px] resize-none transition-colors"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isProcessing}
                className="bg-primary text-black px-6 py-4 rounded-none hover:bg-white disabled:opacity-30 transition-all flex sm:flex-col items-center justify-center gap-2 group"
              >
                <Send className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                <span className="text-[10px] font-bold tracking-[0.2em]">EXE</span>
              </button>
            </div>
            <div className="mt-4 flex flex-col sm:flex-row justify-between items-center px-1 gap-2">
              <div className="flex gap-6 text-white/20">
                 <button className="text-[9px] uppercase tracking-widest hover:text-primary transition-colors flex items-center gap-2">
                    <Sparkles className="w-3 h-3" /> Enhance
                 </button>
                 <button className="text-[9px] uppercase tracking-widest hover:text-white transition-colors">
                    Reset_Agent
                 </button>
              </div>
              <div className="text-[9px] text-white/10 uppercase tracking-[0.2em] font-mono">
                UTF-8 // Payload Stream Encrypted
              </div>
            </div>
          </div>
        </div>

        {/* Status Pane */}
        <div className="lg:col-span-4 flex flex-col gap-8 z-10 pb-12 lg:pb-0">
           {/* Extraction Progress */}
           <div className="bg-[#080808] border border-white/10 rounded-none p-8 shadow-2xl">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h3 className="text-[10px] text-white/30 uppercase tracking-[0.3em] mb-4">State_Merge</h3>
                  <div className="font-serif italic text-2xl text-white">Integration.</div>
                </div>
                <div className="font-serif italic text-4xl text-primary">{Math.round(extractionProgress)}%</div>
              </div>
              <div className="w-full h-1 bg-white/5 overflow-hidden">
                <motion.div 
                  className="h-full bg-primary shadow-[0_0_15px_rgba(var(--color-primary),0.5)]" 
                  initial={{ width: 0 }}
                  animate={{ width: `${extractionProgress}%` }}
                ></motion.div>
              </div>
              
              <div className="mt-10 space-y-4">
                 {[
                   { label: 'Identity Payload Isolated', threshold: 20 },
                   { label: 'Experience Blocks Mapped', threshold: 50 },
                   { label: 'Skill Clusters Categorized', threshold: 80 }
                 ].map((item, i) => (
                   <div key={i} className="flex items-center gap-4 text-white/40 group">
                      <div className={`w-1.5 h-1.5 rounded-full transition-colors ${extractionProgress > item.threshold ? 'bg-primary' : 'bg-white/5'}`}></div>
                      <span className={`text-[10px] uppercase tracking-[0.2em] transition-colors ${extractionProgress > item.threshold ? 'text-white' : 'text-white/20'}`}>
                        {item.label}
                      </span>
                   </div>
                 ))}
              </div>
           </div>

           {/* Identified Entities (Preview) */}
           <div className="bg-transparent border border-white/10 rounded-none p-8 flex-1 shadow-2xl relative overflow-hidden group">
              <h3 className="text-[10px] text-primary uppercase tracking-[0.4em] mb-8 font-bold">Metadata_Monitor</h3>
              <div className="space-y-6">
                 {[
                   { label: 'NAME_BUFFER', value: 'ALEXANDER CHEN', valColor: 'text-white' },
                   { label: 'ENTITIES_COUNT', value: '#EXP: 2 | #SKILL: 14', valColor: 'text-white/60' },
                   { label: 'OPTIMIZATION_FLAG', value: 'LATEX_STABLE', valColor: 'text-primary' }
                 ].map((entity, i) => (
                   <div key={i} className="border-b border-white/5 pb-4 group/item hover:border-primary/20 transition-colors">
                      <div className="text-[9px] text-white/20 mb-2 uppercase tracking-[0.2em]">{entity.label}</div>
                      <div className={`font-mono text-[11px] font-bold ${entity.valColor} tracking-tighter`}>{entity.value}</div>
                   </div>
                 ))}
              </div>
              
              <div className="mt-12">
                 <button 
                  onClick={onComplete}
                  className="w-full h-12 border border-white/10 text-[10px] uppercase tracking-[0.3em] text-white/40 hover:text-white hover:border-primary transition-all disabled:opacity-20"
                  disabled={extractionProgress < 100 && messages.length < 3}
                 >
                    Manual_Override
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

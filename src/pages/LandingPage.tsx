import { useState } from 'react';
import { motion } from 'motion/react';
import { Terminal as TerminalIcon, Verified, EyeOff, BarChart3, Ruler, Check, ArrowRight, BookOpen, FileText } from 'lucide-react';

interface ReviewerCardProps {
  name: string;
  role: string;
  feedback: string;
  score: number;
  status: 'Pass' | 'Flagged';
  icon: any;
}

function ReviewerCard({ name, role, feedback, score, status, icon: Icon }: ReviewerCardProps) {
  const isPass = status === 'Pass';
  return (
    <div className="bg-[#050505] border border-white/10 rounded-none p-4 md:p-6 flex flex-col gap-4">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 border border-white/20 bg-transparent flex items-center justify-center text-primary">
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <div className="font-mono text-[10px] sm:text-xs font-bold leading-none text-white/80">{name}</div>
            <div className="font-mono text-[9px] sm:text-[10px] text-white/40 mt-1">{role}</div>
          </div>
        </div>
        <div className={`px-2 py-1 text-[9px] uppercase tracking-widest flex items-center gap-1 ${
          isPass ? 'text-primary border border-primary/20' : 'text-white/40 border border-white/10'
        }`}>
          {isPass ? <Verified className="w-3 h-3" /> : <Ruler className="w-3 h-3" />}
          {status}
        </div>
      </div>
      <div className="text-[10px] tracking-[0.05em] text-white/40 leading-relaxed font-sans italic">
        "{feedback}"
      </div>
      <div className="h-px w-full bg-white/10 my-1"></div>
      <div className="flex justify-between items-center text-[9px] uppercase tracking-widest font-mono">
        <span className="text-white/40">Review_Score</span>
        <span className={`font-bold ${isPass ? 'text-primary' : 'text-white/60'}`}>{score}/100</span>
      </div>
    </div>
  );
}

export default function LandingPage({ onStart }: { onStart: () => void }) {
  const [activeTemplate, setActiveTemplate] = useState(1);

  const templates = [
    { id: 1, name: 'Executive', color: 'from-[#1a1a1a] to-[#050505]' },
    { id: 2, name: 'Modern Mono', color: 'from-[#121212] to-[#222]' },
    { id: 3, name: 'Minimalist', color: 'bg-[#111]' },
  ];

  return (
    <div className="flex flex-col w-full h-full overflow-y-auto overflow-x-hidden">
      {/* Hero Section */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto py-12 md:py-24 flex flex-col items-center text-center relative z-10 w-full">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] md:w-[800px] h-[200px] md:h-[400px] bg-primary/10 blur-[60px] md:blur-[120px] rounded-full pointer-events-none -z-10"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-2 py-1 border-b border-white/10 mb-8 md:mb-12"
        >
          <span className="text-[8px] md:text-[10px] tracking-[0.4em] uppercase text-primary font-bold">System Status: Active</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-serif font-light text-white italic text-5xl md:text-[88px] leading-[0.9] max-w-[1000px] mb-8 md:mb-12 tracking-tighter"
        >
          Engineering <br/> <span className="not-italic">Precision.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-sans text-base md:text-lg text-white/60 font-light leading-relaxed max-w-xs md:max-w-sm mb-12 md:mx-auto"
        >
          High-performance resume architecture reserved for the few. AI-reviewed, LaTeX-styled, and mathematically optimized.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-6 mb-20 md:mb-32"
        >
          <button 
            onClick={onStart}
            className="bg-primary text-black px-12 py-4 font-bold text-[10px] sm:text-xs uppercase tracking-[0.3em] hover:bg-white transition-colors"
          >
            Initialize
          </button>
          <button 
            onClick={onStart}
            className="border border-white/20 text-white/60 hover:text-white px-12 py-4 font-bold text-[10px] sm:text-xs uppercase tracking-[0.3em] transition-colors"
          >
            View Demo
          </button>
        </motion.div>

        {/* Feature Grid: The Resume Court */}
        <div className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 text-left mb-32">
          {/* Terminal Mockup */}
          <div className="lg:col-span-5 bg-black border border-white/10 rounded-none overflow-hidden flex flex-col shadow-2xl h-[400px] lg:h-auto order-2 lg:order-1">
             <div className="bg-[#050505] border-b border-white/10 px-4 py-3 flex items-center gap-4">
                <div className="flex gap-2 text-white/40">
                  <span className="w-2 h-2 rounded-full border border-current"></span>
                  <span className="w-2 h-2 rounded-full border border-current"></span>
                  <span className="w-2 h-2 rounded-full border border-current"></span>
                </div>
                <div className="text-[10px] text-white/20 uppercase tracking-widest ml-4 font-mono">agent-reviewer.sh</div>
             </div>
             <div className="p-4 font-mono text-[11px] text-primary/60 leading-relaxed flex-1 bg-[#020202] break-words">
                <div className="text-white/40 mb-2">&gt; Initializing ATS payload parser... [OK]</div>
                <div className="text-white/40 mb-4">&gt; Loading Meta SWE rubric weights... [OK]</div>
                <div className="mb-1 uppercase tracking-tighter text-[9px] text-white/20 font-bold">Section: Experience</div>
                <div className="pl-4 border-l border-white/10 ml-1 mb-4 text-white/60 italic">
                  Line 42: "Improved database query performance."<br/>
                  <span className="text-white/30 font-bold">Lacks quantifiable metrics.</span><br/>
                  <span className="text-primary font-bold">FIX: Query latency reduced by 45% via indexing.</span>
                </div>
                <div className="mb-1 uppercase tracking-tighter text-[9px] text-white/20 font-bold">Keyword Density</div>
                <div className="pl-4 text-white/40 blinking-cursor">
                  Kubernetes: Optimal<br/>
                  React: Underrepresented
                </div>
             </div>
          </div>

          {/* Right Column: Scoring & Features */}
          <div className="lg:col-span-7 flex flex-col gap-8 lg:gap-12 order-1 lg:order-2 w-full">
            <div className="bg-[#080808] border border-white/10 rounded-none p-6 md:p-8 lg:p-12 relative overflow-hidden flex flex-col justify-between hover:bg-white/[0.02] transition-colors group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] rounded-full pointer-events-none"></div>
              
              <div className="flex items-center justify-between mb-8">
                <div className="text-[10px] tracking-[0.4em] uppercase text-primary font-bold">Template Showcase</div>
                <div className="flex gap-4">
                  {templates.map(t => (
                    <button 
                      key={t.id}
                      onClick={() => setActiveTemplate(t.id)}
                      className={`text-[9px] tracking-widest uppercase transition-colors ${activeTemplate === t.id ? 'text-white underline underline-offset-4' : 'text-white/30 hover:text-white'}`}
                    >
                      {t.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <motion.div 
                  key={activeTemplate}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white p-8 lg:p-12 shadow-2xl min-h-[300px] text-black"
                >
                  <div className="border-b-2 border-black pb-4 mb-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold tracking-tighter uppercase">Alexander Chen</h3>
                      <div className="text-[9px] mt-2 text-gray-500 uppercase flex justify-center gap-2">
                        <span>alex.chen@dev.io</span> • <span>San Francisco, CA</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-baseline mb-1">
                        <span className="font-bold text-xs uppercase">Senior Infrastructure Engineer</span>
                        <span className="text-[10px] italic">2021 — Present</span>
                      </div>
                      <div className="text-[10px] font-serif italic text-gray-700 mb-2">Stripe</div>
                      <ul className="text-[9px] list-disc pl-4 space-y-1 text-gray-600">
                        <li>Scaled distributed ledger handling 5M+ daily transactions using Go/Kafka.</li>
                        <li>Reduced API latency by 40% via Redis orchestration and query optimization.</li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </div>
              
              <div className="mt-8 flex justify-between items-center px-4">
                <span className="text-[10px] uppercase tracking-widest text-white/30">Preview Mode: 0{activeTemplate}</span>
                <span className="inline-flex items-center gap-2 flex-col font-serif italic text-sm text-white/60">
                   <FileText className="w-4 h-4" />
                   exported_resume.pdf
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-8 w-full">
              <ReviewerCard 
                name="L6 Staff Engineer"
                role="Google \ Search"
                feedback="Strong impact metrics in system design. Latency reduction is clearly articulated."
                score={94}
                status="Pass"
                icon={Verified}
              />
              <ReviewerCard 
                name="Engineering Manager"
                role="Meta \ Infra"
                feedback="Vague scaling claims. Needs specific RPS numbers or latency percentiles."
                score={62}
                status="Flagged"
                icon={Ruler}
              />
            </div>
          </div>
        </div>

        {/* Why CrispCV */}
        <div className="text-center mb-16 px-6">
          <h2 className="font-serif italic font-light text-4xl text-white mb-6 tracking-tight">Precision <span className="not-italic">Engineered.</span></h2>
          <p className="font-sans text-white/40 font-light max-w-2xl mx-auto text-sm md:text-base">Engineered to bypass probabilistic filters and appeal directly to senior technical recruiters at Tier-1 firms.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-gutter w-full max-w-[1200px] px-6">
           {[
             { title: 'No AI Tells', desc: 'Our LLM pipeline is strictly constrained. We eliminate standard AI buzzwords and enforce a factual, engineering-standard tone.', icon: EyeOff },
             { title: 'Metric-Driven Bullets', desc: 'The compiler forces you to quantify impact. If a bullet lacks a metric, the engine flags it as a fatal warning.', icon: BarChart3 },
             { title: 'ATS-Optimized', desc: 'Outputs pure, semantic PDF text streams. Perfect parsing score guaranteed on all major platforms.', icon: Ruler }
           ].map((item, idx) => (
             <div key={idx} className="bg-transparent border border-white/10 rounded-none p-8 md:p-12 flex flex-col text-left hover:bg-white/[0.02] transition-colors group">
                <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center mb-8 text-primary group-hover:border-primary/40 transition-colors">
                  <item.icon className="w-4 h-4" />
                </div>
                <h3 className="font-serif italic text-2xl text-white mb-4">{item.title}</h3>
                <p className="font-sans text-xs md:text-sm text-white/40 leading-relaxed font-light">{item.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-white/10">
        <div className="text-center mb-16 md:mb-20">
          <div className="text-[10px] tracking-[0.4em] uppercase text-primary font-bold mb-4">Membership</div>
          <h2 className="font-serif italic font-light text-4xl text-white mb-6">Concierge <span className="not-italic">Selection.</span></h2>
          <p className="font-sans text-white/40 font-light text-sm">Simple, predictable pricing for high-performance engineers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-gutter max-w-4xl mx-auto">
          {/* Free Tier */}
          <div className="bg-transparent border border-white/10 rounded-none p-8 md:p-12 flex flex-col text-left hover:bg-white/[0.02] transition-colors">
            <h3 className="text-[10px] tracking-[0.2em] uppercase text-white/30 mb-8">Community Edition</h3>
            <div className="font-serif italic text-4xl text-white mb-8">$0<span className="text-sm not-italic text-white/30 ml-2">/mo</span></div>
            <ul className="space-y-6 font-sans text-xs text-white/60 font-light mb-16 flex-grow">
              <li className="flex items-center gap-4"><Check className="w-4 h-4 text-primary" /> 1 Resume Output</li>
              <li className="flex items-center gap-4"><Check className="w-4 h-4 text-primary" /> Standard LaTeX Template</li>
              <li className="flex items-center gap-4"><Check className="w-4 h-4 text-primary" /> Basic Syntax Checking</li>
            </ul>
            <button className="w-full h-12 border border-white/20 text-[10px] uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors flex items-center justify-center">Deploy Free</button>
          </div>

          {/* Pro Tier */}
          <div className="bg-[#080808] border border-primary/40 rounded-none p-8 md:p-12 flex flex-col text-left relative shadow-[0_0_60px_rgba(194,163,130,0.05)]">
            <div className="absolute top-0 right-12 -translate-y-1/2 bg-primary text-black text-[9px] px-4 py-1.5 font-bold uppercase tracking-[0.2em]">Inquire</div>
            <h3 className="text-[10px] tracking-[0.2em] uppercase text-primary font-bold mb-8">Pro Engineer</h3>
            <div className="font-serif italic text-4xl text-white mb-8">$12<span className="text-sm not-italic text-white/30 ml-2">/mo</span></div>
            <ul className="space-y-6 font-sans text-xs text-white/60 font-light mb-16 flex-grow">
              <li className="flex items-center gap-4"><Check className="w-4 h-4 text-primary" /> Unlimited Resumes</li>
              <li className="flex items-center gap-4"><Check className="w-4 h-4 text-primary" /> AI Agent Review</li>
              <li className="flex items-center gap-4"><Check className="w-4 h-4 text-primary" /> Bullet Metric Enforcer</li>
              <li className="flex items-center gap-4"><Check className="w-4 h-4 text-primary" /> Custom Topologies</li>
            </ul>
            <button className="w-full h-12 bg-primary text-black text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-white hover:text-black transition-colors flex items-center justify-center">Initialize Subscription</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-white/10 bg-[#020202] py-16 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
          <div className="text-xs tracking-[0.3em] uppercase font-semibold text-white/40">
             Crisp<span className="text-primary italic font-serif lowercase tracking-normal text-lg">CV</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-8 text-[9px] uppercase tracking-[0.3em] text-white/30">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">API</a>
            <a href="#" className="hover:text-white transition-colors">Concierge</a>
          </nav>
          <div className="text-[9px] uppercase tracking-[0.3em] text-white/20 font-mono">
            © 2024 CrispCV Private Collection.
          </div>
        </div>
      </footer>
    </div>
  );
}

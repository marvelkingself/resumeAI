import { motion } from 'motion/react';
import { 
  Terminal, ShieldCheck, AlertTriangle, Search, 
  Cpu, FileText, ChevronRight, BarChart3, TrendingUp, Info
} from 'lucide-react';

interface RubricScore {
  title: string;
  score: number;
  max: number;
  description: string;
  feedback: string[];
}

const RUBRIC_SCORES: RubricScore[] = [
  {
    title: "Quantifiable Impact",
    score: 85,
    max: 100,
    description: "Evaluates how effectively engineering contributions are articulated using data.",
    feedback: [
      "Stripe experience has excellent metrics (5M+ transactions, 40% latency red).",
      "Twilio section needs specific numbers for 'automated CI/CD pipelines'—how much time was saved?"
    ]
  },
  {
    title: "Keyword Density (ATS)",
    score: 92,
    max: 100,
    description: "Evaluates matching efficiency for modern Backend/Infra roles.",
    feedback: [
      "Found: Go, Kafka, Redis, gRPC, Python, Kubernetes.",
      "Missing: 'Terraform' or 'Infrastructure as Code' as explicit keywords, though hinted at."
    ]
  },
  {
    title: "Tone & Engineering Standard",
    score: 78,
    max: 100,
    description: "Evaluates professional clarity and removal of non-factual filler words.",
    feedback: [
      "Avoid 'cutting edge' in education section—unnecessary adjective.",
      "Sentence structure is strong and active."
    ]
  }
];

export default function ReviewerPage() {
  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto px-6 md:px-12 py-8 max-w-[1440px] mx-auto w-full">
      {/* Page Heading */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12 md:mb-20 border-b border-white/10 pb-8 md:pb-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-bold">Heuristic Analysis Engine</span>
          </div>
          <h1 className="font-serif italic font-light text-4xl md:text-[56px] text-white leading-none">Agent Review<span className="not-italic"> Panel</span></h1>
        </div>
        <div className="text-[10px] tracking-[0.2em] uppercase text-white/40 font-mono">
          Session ID: #4209
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 pb-24">
        {/* Left: Overall Health Score */}
        <div className="lg:col-span-4 space-y-8">
           <div className="bg-[#080808] border border-primary/30 rounded-none p-8 md:p-12 flex flex-col items-center text-center relative overflow-hidden shadow-[0_0_50px_rgba(192,193,255,0.05)]">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
              <h3 className="text-[10px] uppercase tracking-widest text-white/40 mb-10">Aggregate SWE Score</h3>
              
              <div className="relative w-40 h-40 md:w-48 md:h-48 flex items-center justify-center mb-8">
                <svg className="w-full h-full -rotate-90">
                  <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/5" />
                  <motion.circle 
                    cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="4" fill="transparent" 
                    strokeDasharray={2 * Math.PI * 88}
                    initial={{ strokeDashoffset: 2 * Math.PI * 88 }}
                    animate={{ strokeDashoffset: (2 * Math.PI * 88) * (1 - 0.85) }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="text-primary" 
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                   <motion.span 
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="font-serif italic text-6xl text-white tracking-tighter"
                   >
                    85
                   </motion.span>
                   <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 mt-2">Excellent</span>
                </div>
              </div>

              <p className="font-sans text-sm text-white/60 leading-relaxed mb-10 font-light px-4">
                Your resume is in the <span className="text-white italic underline underline-offset-4">94th percentile</span> for Backend roles at Tier-1 companies. Minor optimization needed to reach elite status.
              </p>

              <button className="w-full h-12 bg-primary text-black text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-white transition-colors flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4" /> RE-CALCULATE
              </button>
           </div>

           <div className="bg-transparent border border-white/10 rounded-none p-8">
              <h4 className="text-xs uppercase tracking-[0.2em] text-white/40 mb-8 flex items-center gap-3">
                <TrendingUp className="w-4 h-4 text-primary" /> Key Improvements
              </h4>
              <div className="space-y-4">
                 {[
                   { t: 'Metric Coverage', v: '+12%', color: 'text-primary' },
                   { t: 'Keyword Alignment', v: '+8%', color: 'text-primary' },
                   { t: 'Action Verb Power', v: 'Optimal', color: 'text-white' },
                 ].map((stat, i) => (
                   <div key={i} className="flex justify-between items-center py-4 border-b border-white/10 group">
                      <span className="font-sans text-xs text-white/40 group-hover:text-white transition-colors">{stat.t}</span>
                      <span className={`font-mono text-xs font-bold ${stat.color}`}>{stat.v}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Right: Detailed Rubric Feedback */}
        <div className="lg:col-span-8 flex flex-col gap-8">
           {RUBRIC_SCORES.map((rubric, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: idx * 0.1 }}
               className="bg-[#050505] border border-white/10 rounded-none overflow-hidden hover:border-primary/40 transition-colors group"
             >
                <div className="p-8 md:p-12">
                   <div className="flex flex-col sm:flex-row justify-between items-start mb-8 md:mb-12 gap-6">
                      <div className="flex-1">
                        <h3 className="font-serif italic text-2xl text-white mb-4">{rubric.title}</h3>
                        <p className="font-sans text-xs md:text-sm text-white/40 font-light leading-relaxed max-w-xl">{rubric.description}</p>
                      </div>
                      <div className="text-right flex flex-col items-end">
                         <div className="font-serif italic text-4xl text-white">{rubric.score}<span className="text-white/20 text-xl font-sans not-italic">/{rubric.max}</span></div>
                         <div className="w-24 md:w-32 h-1 bg-white/5 mt-4 overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${(rubric.score/rubric.max)*100}%` }}
                              transition={{ duration: 1, delay: 0.5 + (idx * 0.2) }}
                              className="h-full bg-primary"
                            ></motion.div>
                         </div>
                      </div>
                   </div>

                   <div className="relative pl-8 space-y-6">
                      {/* Vertical line indicator */}
                      <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10 group-hover:bg-primary/20 transition-colors"></div>
                      
                      {rubric.feedback.map((f, i) => {
                        const isWarning = f.includes('Missing') || f.includes('needs');
                        return (
                          <div key={i} className="flex gap-6 items-start group/bullet">
                             <div className={`mt-1 border border-current p-1.5 rounded-full flex shrink-0 ${isWarning ? 'text-primary/40' : 'text-primary'}`}>
                                {isWarning ? <AlertTriangle className="w-3 h-3" /> : <ShieldCheck className="w-3 h-3" />}
                             </div>
                             <div className="font-sans text-xs md:text-sm text-white/60 leading-relaxed font-light group-hover/bullet:text-white transition-colors cursor-default">
                                {f}
                             </div>
                          </div>
                        );
                      })}
                   </div>
                </div>
                <div className="bg-white/2 px-8 py-4 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
                   <span className="text-[9px] uppercase tracking-widest text-white/20 flex items-center gap-2">
                      <Info className="w-3 h-3" /> SOURCE_REF_DETACHED
                   </span>
                   <button className="text-primary text-[9px] font-bold tracking-[0.2em] uppercase flex items-center gap-2 hover:text-white transition-colors">
                      OPTIMIZE_AUTOMATICALLY <ChevronRight className="w-3 h-3" />
                   </button>
                </div>
             </motion.div>
           ))}

           {/* Production Export Footer */}
           <div className="mt-12 p-8 md:p-12 border border-primary/20 bg-[#080808] flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
              <div className="flex flex-col md:flex-row items-center gap-6">
                 <div className="w-16 h-16 border border-white/20 rounded-full flex items-center justify-center text-primary group hover:border-primary transition-colors">
                    <FileText className="w-6 h-6" />
                 </div>
                 <div>
                    <h4 className="font-serif italic text-2xl text-white mb-2">Final Blueprint Ready</h4>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/20">LATEX_EMBED: SUCCESSFUL (0 ERRORS)</p>
                 </div>
              </div>
              <button className="w-full md:w-auto h-14 bg-primary text-black px-12 text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-white transition-colors shadow-2xl">
                 GENERATE PRODUCTION PDF
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}

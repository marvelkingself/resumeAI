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
    <div className="flex flex-col h-full bg-background overflow-y-auto px-margin-desktop py-lg max-w-[1440px] mx-auto w-full">
      {/* Page Heading */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md mb-xl border-b border-outline-variant pb-md">
        <div>
          <div className="flex items-center gap-sm mb-2">
            <Cpu className="w-5 h-5 text-primary" />
            <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em] font-bold">Heuristic Analysis Engine</span>
          </div>
          <h1 className="font-headline-lg text-3xl font-bold text-on-surface">Agent Reviewer Panel</h1>
        </div>
        <div className="flex items-center gap-xs font-mono text-[11px] text-on-surface-variant bg-surface-container px-3 py-1.5 rounded border border-outline-variant">
          <Terminal className="w-4 h-4" /> ANALYSIS_SESSION: #4209
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
        {/* Left: Overall Health Score */}
        <div className="lg:col-span-4 space-y-gutter">
           <div className="bg-surface-container-high border border-primary/30 rounded-2xl p-xl flex flex-col items-center text-center relative overflow-hidden shadow-[0_0_50px_rgba(192,193,255,0.05)]">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
              <h3 className="font-mono text-xs text-on-surface-variant uppercase tracking-widest mb-6">Aggregate SWE Score</h3>
              
              <div className="relative w-48 h-48 flex items-center justify-center mb-6">
                <svg className="w-full h-full -rotate-90">
                  <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-surface-container-highest" />
                  <motion.circle 
                    cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="8" fill="transparent" 
                    strokeDasharray={2 * Math.PI * 88}
                    initial={{ strokeDashoffset: 2 * Math.PI * 88 }}
                    animate={{ strokeDashoffset: (2 * Math.PI * 88) * (1 - 0.85) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="text-primary" 
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                   <span className="font-headline-xl text-5xl font-bold text-on-surface tracking-tighter">85</span>
                   <span className="font-mono text-[10px] text-on-surface-variant uppercase">Excellent</span>
                </div>
              </div>

              <p className="font-sans text-sm text-on-surface-variant leading-relaxed mb-8">
                Your resume is in the <span className="text-tertiary">94th percentile</span> for Backend roles at Tier-1 companies. Minor optimization needed to reach elite status.
              </p>

              <button className="w-full bg-primary text-on-primary py-md rounded font-mono text-xs font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4" /> RE-CALCULATE METRICS
              </button>
           </div>

           <div className="bg-surface-container border border-outline-variant rounded-xl p-6">
              <h4 className="font-headline-md text-base mb-6 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" /> Key Improvements
              </h4>
              <div className="space-y-4">
                 {[
                   { t: 'Metric Coverage', v: '+12%', color: 'text-tertiary' },
                   { t: 'Keyword Alignment', v: '+8%', color: 'text-tertiary' },
                   { t: 'Action Verb Power', v: 'Optimal', color: 'text-primary' },
                 ].map((stat, i) => (
                   <div key={i} className="flex justify-between items-center bg-surface-container-lowest p-3 rounded border border-outline-variant">
                      <span className="font-sans text-xs text-on-surface-variant">{stat.t}</span>
                      <span className={`font-mono text-xs font-bold ${stat.color}`}>{stat.v}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Right: Detailed Rubric Feedback */}
        <div className="lg:col-span-8 flex flex-col gap-gutter">
           {RUBRIC_SCORES.map((rubric, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.1 }}
               className="bg-surface-container border border-outline-variant rounded-2xl overflow-hidden hover:border-primary/50 transition-colors group"
             >
                <div className="p-xl">
                   <div className="flex justify-between items-start mb-6">
                      <div className="flex-1 pr-8">
                        <h3 className="font-headline-md text-xl text-on-surface mb-2">{rubric.title}</h3>
                        <p className="font-sans text-sm text-on-surface-variant">{rubric.description}</p>
                      </div>
                      <div className="text-right">
                         <div className="font-headline-lg text-2xl font-bold text-on-surface">{rubric.score}<span className="text-on-surface-variant text-base">/{rubric.max}</span></div>
                         <div className="w-16 h-1.5 bg-surface-container-highest rounded-full mt-2 overflow-hidden border border-outline-variant">
                            <div className="h-full bg-primary" style={{ width: `${(rubric.score/rubric.max)*100}%` }}></div>
                         </div>
                      </div>
                   </div>

                   <div className="relative pl-6 space-y-4">
                      {/* Vertical line indicator */}
                      <div className="absolute left-1 top-1 bottom-1 w-0.5 bg-outline-variant group-hover:bg-primary/30 transition-colors"></div>
                      
                      {rubric.feedback.map((f, i) => {
                        const isWarning = f.includes('Missing') || f.includes('needs');
                        return (
                          <div key={i} className="flex gap-4 items-start">
                             <div className={`mt-1 bg-surface-container-highest p-1 rounded flex shrink-0 ${isWarning ? 'text-error' : 'text-primary'}`}>
                                {isWarning ? <AlertTriangle className="w-3.5 h-3.5" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                             </div>
                             <div className="font-sans text-sm text-on-surface leading-relaxed">
                                {f}
                             </div>
                          </div>
                        );
                      })}
                   </div>
                </div>
                <div className="bg-surface-container-low px-xl py-3 border-t border-outline-variant flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <span className="font-mono text-[10px] text-on-surface-variant flex items-center gap-1">
                      <Info className="w-3 h-3" /> CLICK TO VIEW CONTEXT IN SOURCE
                   </span>
                   <button className="text-primary font-mono text-[10px] font-bold flex items-center gap-1 hover:underline">
                      OPTIMIZE_AUTOMATICALLY <ChevronRight className="w-3 h-3" />
                   </button>
                </div>
             </motion.div>
           ))}

           {/* Call to Action: Final Result */}
           <div className="bg-primary-fixed border border-primary/20 rounded-2xl p-xl flex flex-col md:flex-row justify-between items-center gap-lg">
              <div className="flex gap-4">
                 <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-primary shadow-lg border border-primary/20">
                    <FileText className="w-6 h-6" />
                 </div>
                 <div>
                    <h4 className="font-headline-md text-xl text-primary-container font-bold mb-1">Final Result Ready</h4>
                    <p className="font-mono text-xs text-primary-container opacity-80">LATEX_COMPILATION: SUCCESSFUL (0 ERRORS, 2 WARNINGS)</p>
                 </div>
              </div>
              <button className="bg-primary text-on-primary px-xl py-md rounded-lg font-mono text-sm font-bold shadow-xl hover:bg-primary/90 transition-all flex items-center gap-3">
                 <FileText className="w-4 h-4" /> GENERATE_PRODUCTION_PDF
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}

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
    <div className="bg-surface-container-low border border-outline-variant rounded-lg p-md flex flex-col gap-md">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-sm">
          <div className="w-8 h-8 rounded bg-surface-container-highest flex items-center justify-center text-primary">
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <div className="font-mono text-xs font-bold leading-none">{name}</div>
            <div className="font-mono text-[10px] text-on-surface-variant mt-1">{role}</div>
          </div>
        </div>
        <div className={`px-2 py-1 rounded font-mono text-[10px] flex items-center gap-1 ${
          isPass ? 'bg-tertiary/10 border border-tertiary/20 text-tertiary' : 'bg-error/10 border border-error/20 text-error'
        }`}>
          {isPass ? <Verified className="w-3 h-3" /> : <Ruler className="w-3 h-3" />}
          {status}
        </div>
      </div>
      <div className="font-mono text-[11px] text-on-surface-variant leading-relaxed">
        &gt; "{feedback}"
      </div>
      <div className="h-px w-full bg-outline-variant my-xs"></div>
      <div className="flex justify-between items-center font-mono text-[11px]">
        <span className="text-on-surface-variant">Review Score</span>
        <span className={`font-bold ${isPass ? 'text-primary' : 'text-error'}`}>{score}/100</span>
      </div>
    </div>
  );
}

export default function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col w-full h-full overflow-y-auto overflow-x-hidden">
      {/* Hero Section */}
      <section className="px-margin-desktop max-w-[1440px] mx-auto py-24 flex flex-col items-center text-center relative z-10 w-full">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-sm py-1 rounded-full border border-outline-variant bg-surface-container-low mb-8"
        >
          <span className="flex w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
          <span className="font-mono text-[10px] text-on-surface-variant">v2.4.0 Engine Update Live</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-headline-xl text-5xl md:text-6xl text-on-surface max-w-[900px] mb-6 tracking-tight leading-tight"
        >
          Get an Elite Engineering Resume in <span className="text-primary italic">60 Seconds.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-sans text-lg text-on-surface-variant max-w-[700px] mb-10"
        >
          AI-generated, LaTeX-styled, and mathematically optimized. Automatically reviewed and scored by agents fine-tuned on grading rubrics from Google, Meta, and Adobe.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-gutter mb-20"
        >
          <button 
            onClick={onStart}
            className="bg-primary text-on-primary font-mono text-sm px-xl py-md rounded hover:bg-primary/90 transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(192,193,255,0.25)] group"
          >
            <TerminalIcon className="w-4 h-4" />
            Try for Free
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button className="bg-surface text-on-surface font-mono text-sm px-xl py-md rounded border border-outline-variant hover:bg-surface-container-low transition-all duration-200 flex items-center justify-center gap-2">
            <BookOpen className="w-4 h-4" />
            Read the Docs
          </button>
        </motion.div>

        {/* Feature Grid: The Resume Court */}
        <div className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-gutter text-left mb-32">
          {/* Terminal Mockup */}
          <div className="lg:col-span-5 bg-black border border-outline-variant rounded-lg overflow-hidden flex flex-col shadow-2xl">
             <div className="bg-surface-container-high border-b border-outline-variant px-md py-sm flex items-center gap-sm">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-error/80 border border-error/20"></div>
                  <div className="w-3 h-3 rounded-full bg-secondary/80 border border-secondary/20"></div>
                  <div className="w-3 h-3 rounded-full bg-tertiary/80 border border-tertiary/20"></div>
                </div>
                <div className="font-mono text-[10px] text-on-surface-variant ml-4 uppercase tracking-widest">agent-reviewer.sh</div>
             </div>
             <div className="p-md font-mono text-[11px] text-on-secondary-container leading-relaxed min-h-[250px] bg-black">
                <div className="text-tertiary mb-2">&gt; Initializing ATS payload parser... [OK]</div>
                <div className="text-tertiary mb-4">&gt; Loading Meta SWE rubric weights... [OK]</div>
                <div className="mb-1"><span className="text-primary-fixed italic">~ Analyzing Section: Experience</span></div>
                <div className="pl-4 border-l border-outline-variant ml-1 mb-4 text-on-surface-variant">
                  Line 42: "Improved database query performance."<br/>
                  <span className="text-error font-bold italic">ERR: Lacks quantifiable metrics.</span><br/>
                  <span className="text-tertiary">FIX: "Optimized PostgreSQL indexes, reducing query latency by 45% and saving 1.2s per transaction."</span>
                </div>
                <div className="mb-1"><span className="text-primary-fixed italic">~ Calculating Keyword Density</span></div>
                <div className="pl-4 text-on-surface-variant blinking-cursor">
                  Kubernetes: 4 hits (Optimal)<br/>
                  React: 2 hits (Under-represented)
                </div>
             </div>
          </div>

          {/* Right Column: Scoring & Features */}
          <div className="lg:col-span-7 flex flex-col gap-gutter">
            <div className="bg-surface-container border border-outline-variant rounded-lg p-lg relative overflow-hidden flex flex-col justify-between hover:border-primary/50 transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] rounded-full pointer-events-none"></div>
              <div>
                <div className="flex justify-between items-center mb-4 border-b border-outline-variant pb-2">
                  <h3 className="font-headline-md text-xl text-on-surface">Experience</h3>
                  <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest">auto-formatted</span>
                </div>
                <div className="font-sans text-sm text-on-surface-variant space-y-4">
                  <div>
                    <div className="flex justify-between text-on-surface font-semibold">
                      <span>Senior Backend Engineer</span>
                      <span>2021 - Present</span>
                    </div>
                    <div className="italic text-secondary mt-1">Acme Corp</div>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                      <li>Architected microservices in Go, increasing system throughput by 300%.</li>
                      <li>Deployed infrastructure via Terraform, ensuring 99.99% uptime across 3 regions.</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="mt-6 self-end">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] px-2 py-1 bg-surface-container-high border border-outline-variant rounded text-on-surface-variant">
                  <FileText className="w-3 h-3" />
                  exported_resume.pdf
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter">
              <ReviewerCard 
                name="L6 Staff Engineer"
                role="Google \ Search"
                feedback="Strong impact metrics in system design. Distributed caching mechanism explicitly reduces latency by 40ms."
                score={94}
                status="Pass"
                icon={Verified}
              />
              <ReviewerCard 
                name="Engineering Manager"
                role="Meta \ Infra"
                feedback="Vague scaling claims. 'Improved performance' lacks specific RPS numbers or latency percentiles."
                score={62}
                status="Flagged"
                icon={Ruler}
              />
            </div>
          </div>
        </div>

        {/* Why CrispCV */}
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-4xl font-bold text-on-surface mb-4">Precision Engineered.</h2>
          <p className="font-sans text-on-surface-variant max-w-2xl mx-auto">Engineered to bypass probabilistic filters and appeal directly to senior technical recruiters.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter w-full max-w-[1200px]">
           {[
             { title: 'No AI Tells', desc: 'Our LLM pipeline is strictly constrained. We eliminate standard AI buzzwords and enforce a factual, engineering-standard tone.', icon: EyeOff },
             { title: 'Metric-Driven Bullets', desc: 'The compiler forces you to quantify impact. If a bullet lacks a metric, the engine flags it as a fatal warning.', icon: BarChart3 },
             { title: 'ATS-Optimized', desc: 'Outputs pure, semantic PDF text streams. Perfect parsing score guaranteed on all major platforms.', icon: Ruler }
           ].map((item, idx) => (
             <div key={idx} className="bg-surface-container-low border border-outline-variant rounded-lg p-xl flex flex-col text-left hover:bg-surface-container transition-colors">
                <div className="w-12 h-12 bg-surface-container-highest border border-outline rounded flex items-center justify-center mb-6 text-primary">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-headline-md text-xl text-on-surface mb-3">{item.title}</h3>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-32 px-margin-desktop max-w-[1440px] mx-auto w-full">
        <div className="text-center mb-20">
          <h2 className="font-headline-lg text-4xl font-bold text-on-surface mb-4">Pricing Logic</h2>
          <p className="font-sans text-on-surface-variant">Simple, predictable pricing for high-performance engineers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter max-w-4xl mx-auto">
          {/* Free Tier */}
          <div className="bg-surface-container border border-outline-variant rounded-lg p-xl flex flex-col text-left">
            <h3 className="font-mono text-xs text-on-surface-variant uppercase tracking-widest mb-2">Community Edition</h3>
            <div className="font-headline-xl text-4xl font-bold text-on-surface mb-6">$0<span className="text-base text-on-surface-variant font-normal">/mo</span></div>
            <ul className="space-y-4 font-sans text-sm text-on-surface mb-10 flex-grow">
              <li className="flex items-center gap-3"><Check className="w-4 h-4 text-tertiary" /> 1 Resume Output</li>
              <li className="flex items-center gap-3"><Check className="w-4 h-4 text-tertiary" /> Standard LaTeX Template</li>
              <li className="flex items-center gap-3"><Check className="w-4 h-4 text-tertiary" /> Basic Syntax Checking</li>
            </ul>
            <button className="w-full bg-surface-container-highest text-on-surface font-mono text-xs font-bold px-lg py-md rounded hover:bg-outline-variant transition-colors border border-outline-variant">Deploy Free</button>
          </div>

          {/* Pro Tier */}
          <div className="bg-surface-container-high border border-primary rounded-lg p-xl flex flex-col text-left relative shadow-[0_0_40px_rgba(192,193,255,0.1)]">
            <div className="absolute top-0 right-8 -translate-y-1/2 bg-primary text-on-primary font-mono text-[10px] px-3 py-1 rounded font-bold uppercase tracking-widest">RECOMMENDED</div>
            <h3 className="font-mono text-xs text-primary uppercase tracking-widest mb-2">Pro Engineer</h3>
            <div className="font-headline-xl text-4xl font-bold text-on-surface mb-6">$12<span className="text-base text-on-surface-variant font-normal">/mo</span></div>
            <ul className="space-y-4 font-sans text-sm text-on-surface mb-10 flex-grow">
              <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> Unlimited Resumes</li>
              <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> AI Agent Review (High-Tier Rubrics)</li>
              <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> Bullet Metric Enforcer</li>
              <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> Multiple LaTeX Topologies</li>
            </ul>
            <button className="w-full bg-primary text-on-primary font-mono text-xs font-bold px-lg py-md rounded hover:bg-primary/90 transition-colors shadow-[0_0_15px_rgba(192,193,255,0.2)]">Initialize Subscription</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-outline-variant bg-surface-container-lowest py-16 px-margin-desktop">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="font-headline-md text-2xl font-bold text-primary tracking-tight">CrispCV</div>
          <nav className="flex flex-wrap justify-center gap-md font-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">API Docs</a>
            <a href="#" className="hover:text-primary transition-colors">Changelog</a>
          </nav>
          <div className="font-sans text-xs text-on-surface-variant">
            © 2024 CrispCV. High-Performance Engineering Aesthetic.
          </div>
        </div>
      </footer>
    </div>
  );
}

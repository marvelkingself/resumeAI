import { useState } from 'react';
import { ResumeData } from '../types';
import { motion } from 'motion/react';
import { 
  FileText, Code, Save, ChevronLeft, ChevronRight, 
  Trash2, Plus, Sparkles, Terminal, Info, Layout, Layers
} from 'lucide-react';

interface EditorPageProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export default function EditorPage({ data, onChange }: EditorPageProps) {
  const [activeTab, setActiveTab] = useState<'content' | 'metadata'>('content');
  const [isPreviewExpanded, setIsPreviewExpanded] = useState(false);

  const updatePersonal = (field: string, value: string) => {
    onChange({
      ...data,
      personalDetails: { ...data.personalDetails, [field]: value }
    });
  };

  const updateExperience = (id: string, index: number, field: string, value: any) => {
    const updatedExp = [...data.experience];
    updatedExp[index] = { ...updatedExp[index], [field]: value };
    onChange({ ...data, experience: updatedExp });
  };

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      {/* Editor Header */}
      <div className="h-14 border-b border-outline-variant bg-surface-container-low px-md flex items-center justify-between shrink-0">
        <div className="flex items-center gap-md">
          <button className="p-1 hover:bg-surface-container-high rounded text-on-surface-variant">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="h-4 w-px bg-outline-variant mx-1"></div>
          <div className="flex flex-col">
            <span className="font-mono text-[10px] text-primary uppercase tracking-tighter leading-none mb-0.5">Project_Root</span>
            <span className="font-headline-sm text-sm font-bold text-on-surface">resume_v2_backend_swe.json</span>
          </div>
        </div>

        <div className="flex items-center gap-sm">
           <div className="hidden lg:flex items-center gap-3 mr-4">
              <span className="flex items-center gap-1 font-mono text-[10px] text-tertiary">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                AUTOSAVE_ACTIVE
              </span>
              <span className="font-mono text-[10px] text-on-surface-variant">WORDS: 482</span>
           </div>
           <button className="flex items-center gap-2 bg-surface-container-high hover:bg-outline-variant text-on-surface px-md py-1.5 rounded font-mono text-[11px] border border-outline-variant transition-colors">
              <Save className="w-4 h-4" /> COMMIT
           </button>
           <button className="flex items-center gap-2 bg-primary text-on-primary px-md py-1.5 rounded font-mono text-[11px] font-bold hover:opacity-90 transition-opacity">
              <FileText className="w-4 h-4" /> EXPORT PDF
           </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Side: Form Editor */}
        <div className={`flex flex-col transition-all duration-300 ${isPreviewExpanded ? 'w-0 opacity-0' : 'w-full lg:w-1/2'} border-r border-outline-variant bg-surface-container-lowest`}>
          {/* Section Tabs */}
          <div className="flex border-b border-outline-variant bg-surface-container-low px-md">
             {['content', 'metadata'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-md py-3 font-mono text-xs uppercase tracking-widest relative ${activeTab === tab ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-on-surface'}`}
                >
                  {tab}
                  {activeTab === tab && <motion.div layoutId="tab-active" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></motion.div>}
                </button>
             ))}
          </div>

          <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
            {activeTab === 'content' ? (
              <div className="max-w-2xl mx-auto space-y-12 pb-24">
                {/* Personal Section */}
                <section>
                   <div className="flex items-center gap-2 mb-6 group">
                      <div className="w-2 h-4 bg-primary rounded-full group-hover:h-6 transition-all"></div>
                      <h3 className="font-headline-sm text-xl font-bold uppercase tracking-tight text-on-surface">Identity Payload</h3>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                      <EditorInput 
                        label="FULL_NAME" 
                        value={data.personalDetails.fullName} 
                        onChange={(e) => updatePersonal('fullName', e.target.value)} 
                        icon={<Terminal className="w-4 h-4" />}
                      />
                      <EditorInput 
                        label="EMAIL_ADDRESS" 
                        value={data.personalDetails.email} 
                        onChange={(e) => updatePersonal('email', e.target.value)} 
                         icon={<Info className="w-4 h-4" />}
                      />
                      <EditorInput 
                        label="PHONE" 
                        value={data.personalDetails.phone} 
                        onChange={(e) => updatePersonal('phone', e.target.value)} 
                      />
                      <EditorInput 
                        label="LINKEDIN_URI" 
                        value={data.personalDetails.linkedin} 
                        onChange={(e) => updatePersonal('linkedin', e.target.value)} 
                      />
                   </div>
                </section>

                {/* Experience Section */}
                <section>
                   <div className="flex items-center justify-between mb-6 group">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-4 bg-tertiary rounded-full group-hover:h-6 transition-all"></div>
                        <h3 className="font-headline-sm text-xl font-bold uppercase tracking-tight text-on-surface">Experience Stack</h3>
                      </div>
                      <button className="p-2 hover:bg-surface-container-high rounded border border-outline-variant text-tertiary flex items-center gap-1 font-mono text-[10px]">
                        <Plus className="w-4 h-4" /> ADD_BLOCK
                      </button>
                   </div>
                   
                   <div className="space-y-gutter">
                      {data.experience.map((exp, idx) => (
                        <ExperienceBlock 
                          key={exp.id} 
                          exp={exp} 
                          onUpdate={(field, val) => updateExperience(exp.id, idx, field, val)}
                        />
                      ))}
                   </div>
                </section>

                {/* Skills Section */}
                <section>
                   <div className="flex items-center gap-2 mb-6 group">
                      <div className="w-2 h-4 bg-secondary rounded-full group-hover:h-6 transition-all"></div>
                      <h3 className="font-headline-sm text-xl font-bold uppercase tracking-tight text-on-surface">Core Skillset</h3>
                   </div>
                   <div className="bg-surface-container-low border border-outline-variant rounded-lg p-md">
                      <div className="mb-4">
                        <label className="font-mono text-[10px] text-on-surface-variant uppercase mb-1 block">Languages</label>
                        <div className="flex flex-wrap gap-2">
                          {data.skills.languages.map(s => (
                            <span key={s} className="bg-surface-container-highest px-3 py-1 rounded font-mono text-xs text-on-surface border border-outline-variant">{s}</span>
                          ))}
                          <button className="px-3 py-1 rounded border border-dashed border-outline-variant text-outline-variant hover:border-primary hover:text-primary transition-colors">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="font-mono text-[10px] text-on-surface-variant uppercase mb-1 block">Infrastructure & Frameworks</label>
                        <div className="flex flex-wrap gap-2">
                          {data.skills.frameworks.map(s => (
                            <span key={s} className="bg-surface-container-highest px-3 py-1 rounded font-mono text-xs text-on-surface border border-outline-variant">{s}</span>
                          ))}
                          <button className="px-3 py-1 rounded border border-dashed border-outline-variant text-outline-variant hover:border-primary hover:text-primary transition-colors">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                   </div>
                </section>
              </div>
            ) : (
              <div className="p-8 font-mono text-sm text-on-surface-variant">
                &gt; Loading metadata schema...<br/>
                &gt; Template: modern-mono-swe-01.latex<br/>
                &gt; Layout Density: 0.94 (Maximized)<br/>
                &gt; Margins: 0.5in Top/Bottom, 0.5in Left/Right
              </div>
            )}
          </div>
        </div>

        {/* Right Side: PDF Preview */}
        <div className={`flex flex-col bg-surface-container-high transition-all duration-300 ${isPreviewExpanded ? 'flex-1' : 'w-full lg:w-1/2'}`}>
           <div className="h-10 bg-surface-container-high border-b border-outline-variant px-md flex items-center justify-between">
              <div className="flex items-center gap-md">
                <span className="font-mono text-[10px] text-on-surface-variant flex items-center gap-1 uppercase tracking-widest">
                  <Layout className="w-3.5 h-3.5" /> PDF_VIEWPORT_V1
                </span>
                <span className="font-mono text-[10px] text-on-surface-variant px-2 bg-surface-container rounded">100% SCALE</span>
              </div>
              <div className="flex items-center gap-xs">
                 <button 
                  onClick={() => setIsPreviewExpanded(!isPreviewExpanded)}
                  className="p-1 hover:bg-surface-container-highest rounded text-on-surface-variant"
                 >
                    {isPreviewExpanded ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                 </button>
              </div>
           </div>

           <div className="flex-1 overflow-auto p-12 flex justify-center bg-surface-container-highest bg-[radial-gradient(var(--color-outline-variant)_1px,transparent_0)] bg-[length:24px_24px]">
              {/* The "A4 Paper" Preview */}
              <div className="a4-paper p-16 shadow-2xl origin-top transition-transform duration-300">
                  <header className="text-center mb-8 border-b-2 border-black pb-4">
                     <h1 className="text-3xl font-bold tracking-tighter mb-2 uppercase">{data.personalDetails.fullName}</h1>
                     <div className="flex justify-center gap-4 text-[11px] font-medium border-t border-gray-200 mt-2 pt-2 uppercase">
                        <span>{data.personalDetails.email}</span>
                        <span>•</span>
                        <span>{data.personalDetails.phone}</span>
                        <span>•</span>
                        <span>{data.personalDetails.linkedin}</span>
                        <span>•</span>
                        <span>{data.personalDetails.github}</span>
                     </div>
                  </header>

                  <section className="mb-6">
                     <h2 className="text-sm font-bold border-b border-black mb-3 uppercase tracking-widest">Experience</h2>
                     <div className="space-y-5">
                       {data.experience.map(exp => (
                         <div key={exp.id}>
                            <div className="flex justify-between items-baseline mb-1">
                               <h3 className="text-[13px] font-bold uppercase">{exp.company}</h3>
                               <span className="text-[11px] font-semibold italic">{exp.startDate} - {exp.endDate}</span>
                            </div>
                            <div className="text-[12px] italic mb-2">{exp.role}</div>
                            <ul className="list-disc pl-5 text-[11.5px] space-y-1.5 leading-snug">
                              {exp.bullets.map((b, i) => (
                                <li key={i}>{b}</li>
                              ))}
                            </ul>
                         </div>
                       ))}
                     </div>
                  </section>

                  <section className="mb-6">
                     <h2 className="text-sm font-bold border-b border-black mb-3 uppercase tracking-widest">Education</h2>
                     <div className="space-y-4">
                       {data.education.map(edu => (
                         <div key={edu.id} className="flex justify-between items-baseline">
                            <div>
                               <div className="text-[13px] font-bold uppercase">{edu.school}</div>
                               <div className="text-[11px] italic">{edu.degree}</div>
                            </div>
                            <div className="text-[11px] font-semibold">{edu.date}</div>
                         </div>
                       ))}
                     </div>
                  </section>

                  <section>
                      <h2 className="text-sm font-bold border-b border-black mb-3 uppercase tracking-widest">Skills</h2>
                      <div className="text-[11.5px] leading-relaxed">
                        <p><strong>Languages:</strong> {data.skills.languages.join(', ')}</p>
                        <p className="mt-1"><strong>Infrastructure:</strong> {data.skills.frameworks.join(', ')}</p>
                      </div>
                  </section>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function EditorInput({ label, value, onChange, icon }: { label: string, value: string, onChange: (e: any) => void, icon?: any }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest flex justify-between">
        {label}
        {icon}
      </label>
      <input 
        type="text" 
        value={value} 
        onChange={onChange}
        className="bg-surface-container border border-outline-variant rounded px-3 py-2 text-sm text-on-surface focus:border-primary outline-none transition-colors font-sans"
      />
    </div>
  );
}

interface ExperienceBlockProps {
  exp: any;
  onUpdate: (field: string, value: any) => void;
  key?: any;
}

function ExperienceBlock({ exp, onUpdate }: ExperienceBlockProps) {
  const [isAiSuggesting, setIsAiSuggesting] = useState(false);

  const triggerAiImprovement = () => {
     setIsAiSuggesting(true);
     setTimeout(() => setIsAiSuggesting(false), 2000);
  };

  return (
    <div className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden group/card hover:border-outline transition-colors shadow-sm">
       <div className="p-4 bg-surface-container-high/50 border-b border-outline-variant flex justify-between items-center">
          <div className="flex items-center gap-3">
             <Layers className="w-4 h-4 text-primary" />
             <input 
               className="bg-transparent border-none font-bold text-sm text-on-surface focus:outline-none p-0 w-32" 
               value={exp.company}
               onChange={(e) => onUpdate('company', e.target.value)}
             />
          </div>
          <div className="flex items-center gap-3">
             <button onClick={triggerAiImprovement} className="flex items-center gap-1.5 font-mono text-[9px] font-bold text-primary bg-primary/5 px-2 py-1 rounded border border-primary/20 hover:bg-primary/10 transition-colors">
                <Sparkles className={`w-3 h-3 ${isAiSuggesting ? 'animate-spin' : ''}`} /> {isAiSuggesting ? 'ENGINE_REFINING...' : 'ENHANCE_WITH_AI'}
             </button>
             <button className="text-on-surface-variant hover:text-error transition-colors p-1">
                <Trash2 className="w-4 h-4" />
             </button>
          </div>
       </div>
       <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <EditorInput label="ROLE_TITLE" value={exp.role} onChange={(e) => onUpdate('role', e.target.value)} />
             <div className="grid grid-cols-2 gap-2">
                <EditorInput label="START_DATE" value={exp.startDate} onChange={(e) => onUpdate('startDate', e.target.value)} />
                <EditorInput label="END_DATE" value={exp.endDate} onChange={(e) => onUpdate('endDate', e.target.value)} />
             </div>
          </div>
          
          <div>
            <label className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest block mb-2">Bullet_Points (SWE_RUBRIC_ENFORCED)</label>
            <div className="space-y-3">
               {exp.bullets.map((b: string, i: number) => (
                 <div key={i} className="flex gap-2 group/bullet">
                    <div className="flex flex-col items-center pt-2">
                       <div className="w-1.5 h-1.5 rounded-full bg-outline-variant group-focus-within/bullet:bg-primary transition-colors"></div>
                       <div className="w-px flex-1 bg-outline-variant/30 mt-1"></div>
                    </div>
                    <textarea 
                      value={b}
                      onChange={(e) => {
                        const newBullets = [...exp.bullets];
                        newBullets[i] = e.target.value;
                        onUpdate('bullets', newBullets);
                      }}
                      className="flex-1 bg-surface-container-low border border-outline-variant rounded p-3 text-xs leading-relaxed text-on-surface-variant focus:text-on-surface transition-colors focus:outline-none focus:border-primary resize-none min-h-[60px]"
                    />
                 </div>
               ))}
               <button className="w-full py-2 border border-dashed border-outline-variant rounded text-on-surface-variant hover:text-primary hover:border-primary transition-all font-mono text-[10px] uppercase tracking-widest flex items-center justify-center gap-2">
                  <Plus className="w-3.5 h-3.5" /> Push_To_Stack
               </button>
            </div>
          </div>
       </div>
    </div>
  );
}

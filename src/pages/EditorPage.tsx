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
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');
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
    <div className="flex flex-col h-full bg-background overflow-hidden relative">
      {/* Editor Header */}
      <div className="h-16 md:h-20 border-b border-white/10 bg-background px-6 md:px-12 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <button className="p-1 hover:bg-white/5 rounded text-white/40 hidden md:block">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex flex-col">
            <span className="text-[8px] md:text-[10px] tracking-[0.3em] uppercase text-primary font-bold">Project_Root</span>
            <h1 className="font-serif italic text-lg md:text-xl text-white truncate max-w-[150px] md:max-w-none">resume_v2.json</h1>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="flex lg:hidden bg-white/5 p-1 rounded-full border border-white/10">
          <button 
            onClick={() => setMobileView('editor')}
            className={`px-4 py-1.5 rounded-full text-[9px] uppercase tracking-widest transition-colors ${mobileView === 'editor' ? 'bg-primary text-black font-bold' : 'text-white/40'}`}
          >
            Edit
          </button>
          <button 
            onClick={() => setMobileView('preview')}
            className={`px-4 py-1.5 rounded-full text-[9px] uppercase tracking-widest transition-colors ${mobileView === 'preview' ? 'bg-primary text-black font-bold' : 'text-white/40'}`}
          >
            View
          </button>
        </div>

        <div className="flex items-center gap-4 md:gap-8">
           <button className="text-[9px] md:text-[10px] font-bold tracking-[0.3em] uppercase text-white/40 hover:text-white transition-colors">
              Save
           </button>
           <button className="text-[9px] md:text-[10px] font-bold tracking-[0.3em] uppercase text-primary hover:text-white transition-colors border border-primary/20 px-4 md:px-6 py-2 md:py-3 rounded-full">
              Export
           </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Side: Form Editor */}
        <div className={`
          flex flex-col transition-all duration-300 absolute inset-0 lg:relative z-10
          ${isPreviewExpanded ? 'w-0 opacity-0 pointer-events-none' : 'w-full lg:w-1/2'} 
          ${mobileView === 'preview' ? 'translate-x-full lg:translate-x-0' : 'translate-x-0'}
          border-r border-white/10 bg-surface-container
        `}>
          {/* Section Tabs */}
          <div className="flex border-b border-white/5 bg-background px-6 md:px-12">
             {['content', 'metadata'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-4 md:px-6 py-4 md:py-6 text-[9px] md:text-[10px] uppercase tracking-[0.3em] relative ${activeTab === tab ? 'text-white font-bold' : 'text-white/20 hover:text-white'}`}
                >
                  {tab}
                  {activeTab === tab && <motion.div layoutId="tab-active" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></motion.div>}
                </button>
             ))}
          </div>

          <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
            {activeTab === 'content' ? (
              <div className="max-w-2xl mx-auto space-y-12 pb-24">
                {/* Personal Section */}
                <section>
                   <div className="flex items-center gap-4 mb-8">
                      <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-bold">Identity</span>
                      <div className="flex-1 h-px bg-white/5"></div>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <EditorInput 
                        label="FULL_NAME" 
                        value={data.personalDetails.fullName} 
                        onChange={(e) => updatePersonal('fullName', e.target.value)} 
                      />
                      <EditorInput 
                        label="EMAIL_ADDRESS" 
                        value={data.personalDetails.email} 
                        onChange={(e) => updatePersonal('email', e.target.value)} 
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
                   <div className="flex items-center gap-4 mb-8">
                      <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-bold">Experience Stack</span>
                      <div className="flex-1 h-px bg-white/5"></div>
                      <button className="text-[9px] tracking-[0.2em] uppercase text-white/40 hover:text-white transition-colors">
                        Add Block
                      </button>
                   </div>
                   
                   <div className="space-y-8">
                      {data.experience.map((exp, idx) => (
                        <ExperienceBlock 
                          key={exp.id} 
                          exp={exp} 
                          onUpdate={(field, val) => updateExperience(exp.id, idx, field, val)}
                        />
                      ))}
                   </div>
                </section>
              </div>
            ) : (
              <div className="p-8 font-mono text-sm text-white/20">
                <span className="text-primary italic">~ Loading metadata schema...</span><br/>
                &gt; Template: modern-mono-swe-01.latex<br/>
                &gt; Layout Density: 0.94 (Maximized)<br/>
                &gt; Margins: 0.5in Top/Bottom, 0.5in Left/Right
              </div>
            )}
          </div>
        </div>

        {/* Right Side: PDF Preview */}
        <div className={`
          flex flex-col bg-surface-container-high transition-all duration-300 absolute inset-0 lg:relative
          ${isPreviewExpanded ? 'flex-1' : 'w-full lg:w-1/2'}
          ${mobileView === 'editor' ? '-translate-x-full lg:translate-x-0' : 'translate-x-0'}
        `}>
           <div className="h-10 bg-surface-container-high border-b border-white/5 px-6 md:px-12 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-4">
                <span className="text-[9px] text-white/40 flex items-center gap-2 uppercase tracking-widest">
                  <Layout className="w-3 h-3" /> PDF_VIEWPORT_V1
                </span>
                <span className="text-[9px] text-white/20 px-2 bg-white/2 rounded hidden sm:block">100% SCALE</span>
              </div>
              <div className="flex items-center gap-1">
                 <button 
                  onClick={() => setIsPreviewExpanded(!isPreviewExpanded)}
                  className="p-1 hover:bg-white/5 rounded text-white/40 hidden lg:block"
                 >
                    {isPreviewExpanded ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                 </button>
              </div>
           </div>

           <div className="flex-1 overflow-auto p-4 md:p-12 flex justify-center bg-surface-container-highest bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_0)] bg-[length:24px_24px]">
              {/* The "A4 Paper" Preview */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={mobileView}
                className="a4-paper px-16 py-12 shadow-[0_0_100px_rgba(0,0,0,0.5)] origin-top transition-transform duration-300 w-full md:w-auto text-black bg-white"
                style={{ fontFamily: '"Times New Roman", Times, serif' }}
              >
                  <header className="text-center mb-4">
                     <h1 className="text-[32px] font-normal mb-1" style={{ fontVariant: 'small-caps' }}>
                       {data.personalDetails.fullName}
                     </h1>
                     <div className="flex justify-center flex-wrap gap-1 text-[11px] mt-1">
                        {data.personalDetails.phone && <span>{data.personalDetails.phone}</span>}
                        {data.personalDetails.phone && <span>|</span>}
                        {data.personalDetails.email && (
                           <>
                             <a href={`mailto:${data.personalDetails.email}`} className="underline">{data.personalDetails.email}</a>
                             <span>|</span>
                           </>
                        )}
                        {data.personalDetails.linkedin && (
                           <>
                             <a href={data.personalDetails.linkedin} className="underline">
                               {data.personalDetails.linkedin.replace(/^https?:\/\/(www\.)?/, '')}
                             </a>
                             <span>|</span>
                           </>
                        )}
                        {data.personalDetails.github && (
                           <a href={data.personalDetails.github} className="underline">
                             {data.personalDetails.github.replace(/^https?:\/\/(www\.)?/, '')}
                           </a>
                        )}
                     </div>
                  </header>

                  <section className="mb-4">
                     <h2 className="text-[14px] border-b border-black pb-[1px] mb-2" style={{ fontVariant: 'small-caps' }}>Education</h2>
                     <div className="space-y-3">
                       {data.education.map(edu => (
                         <div key={edu.id}>
                            <div className="flex justify-between items-baseline mb-[2px]">
                               <div className="text-[11.5px] font-bold">{edu.school}</div>
                               <div className="text-[11px]">{edu.date}</div>
                            </div>
                            <div className="flex justify-between items-baseline">
                               <div className="text-[11.5px] italic">{edu.degree}</div>
                            </div>
                         </div>
                       ))}
                     </div>
                  </section>

                  <section className="mb-4">
                     <h2 className="text-[14px] border-b border-black pb-[1px] mb-2" style={{ fontVariant: 'small-caps' }}>Experience</h2>
                     <div className="space-y-3">
                       {data.experience.map(exp => (
                         <div key={exp.id}>
                            <div className="flex justify-between items-baseline mb-[1px]">
                               <div className="text-[11.5px] font-bold">{exp.role}</div>
                               <div className="text-[11px]">{exp.startDate} - {exp.endDate}</div>
                            </div>
                            <div className="flex justify-between items-baseline mb-[3px]">
                               <div className="text-[11.5px] italic">{exp.company}</div>
                            </div>
                            <ul className="list-none pl-[18px] text-[11px] space-y-[3px] mt-1 relative">
                              {exp.bullets.map((b, i) => (
                                <li key={i} className="relative">
                                  <span className="absolute -left-[14px] top-[4px] w-[3px] h-[3px] rounded-full bg-black"></span>
                                  {b}
                                </li>
                              ))}
                            </ul>
                         </div>
                       ))}
                     </div>
                  </section>

                  <section>
                      <h2 className="text-[14px] border-b border-black pb-[1px] mb-2" style={{ fontVariant: 'small-caps' }}>Technical Skills</h2>
                      <div className="text-[11px] leading-snug flex flex-col gap-1">
                        <div>
                           <strong>Languages:</strong> {data.skills.languages.join(', ')}
                        </div>
                        <div>
                           <strong>Frameworks & Tools:</strong> {data.skills.frameworks.join(', ')}
                        </div>
                      </div>
                  </section>
              </motion.div>
           </div>
        </div>
      </div>
    </div>
  );
}

function EditorInput({ label, value, onChange, icon }: { label: string, value: string, onChange: (e: any) => void, icon?: any }) {
  return (
    <div className="flex flex-col gap-3">
      <label className="text-[9px] tracking-[0.2em] uppercase text-white/20 flex justify-between">
        {label}
        {icon}
      </label>
      <input 
        type="text" 
        value={value} 
        onChange={onChange}
        className="bg-transparent border border-white/5 rounded-none px-4 py-3 text-sm text-white focus:border-primary/40 outline-none transition-colors font-sans"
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
    <div className="bg-transparent border border-white/5 rounded-none overflow-hidden group/card hover:border-white/10 transition-colors">
       <div className="p-6 bg-white/2 border-b border-white/5 flex justify-between items-center">
          <div className="flex items-center gap-3">
             <input 
               className="bg-transparent border-none font-serif italic text-lg text-white focus:outline-none p-0 w-48" 
               value={exp.company}
               onChange={(e) => onUpdate('company', e.target.value)}
             />
          </div>
          <div className="flex items-center gap-6">
             <button onClick={triggerAiImprovement} className="text-[9px] tracking-[0.2em] uppercase text-primary hover:text-white transition-colors">
                 {isAiSuggesting ? 'Refining...' : 'Enhance'}
             </button>
             <button className="text-white/20 hover:text-white transition-colors">
                <Trash2 className="w-4 h-4" />
             </button>
          </div>
       </div>
       <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <EditorInput label="ROLE_TITLE" value={exp.role} onChange={(e) => onUpdate('role', e.target.value)} />
             <div className="grid grid-cols-2 gap-4">
                <EditorInput label="START_DATE" value={exp.startDate} onChange={(e) => onUpdate('startDate', e.target.value)} />
                <EditorInput label="END_DATE" value={exp.endDate} onChange={(e) => onUpdate('endDate', e.target.value)} />
             </div>
          </div>
          
          <div>
            <label className="text-[9px] tracking-[0.2em] uppercase text-white/20 block mb-6">Bullet_Points</label>
            <div className="space-y-6">
               {exp.bullets.map((b: string, i: number) => (
                 <div key={i} className="flex gap-4 group/bullet">
                    <textarea 
                      value={b}
                      onChange={(e) => {
                        const newBullets = [...exp.bullets];
                        newBullets[i] = e.target.value;
                        onUpdate('bullets', newBullets);
                      }}
                      className="flex-1 bg-transparent border-b border-white/5 py-4 text-xs leading-relaxed text-white/40 focus:text-white transition-colors focus:outline-none focus:border-primary/40 resize-none min-h-[60px]"
                    />
                 </div>
               ))}
               <button className="w-full py-6 border border-dashed border-white/5 text-[9px] tracking-[0.2em] uppercase text-white/20 hover:text-primary hover:border-primary transition-all">
                  Add Bullet
               </button>
            </div>
          </div>
       </div>
    </div>
  );
}

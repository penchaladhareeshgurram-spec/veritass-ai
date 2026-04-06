import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Cpu, Globe, Shield, Code, BookOpen, Info, Zap, CheckCircle2 } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  icon: React.ComponentType<{ className?: string }>;
}

const Modal = ({ isOpen, onClose, title, children, icon: Icon }: ModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl glass dark:glass-dark rounded-3xl shadow-2xl overflow-hidden border-white/20 dark:border-white/10"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/20 dark:border-white/10 bg-white/20 dark:bg-slate-800/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-200 dark:shadow-none">
                  <Icon className="text-white w-5 h-5" />
                </div>
                <h3 className="text-xl font-display font-bold dark:text-white">{title}</h3>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/40 dark:hover:bg-slate-700/40 rounded-full transition-all"
              >
                <X className="w-5 h-5 text-slate-500 dark:text-slate-400" />
              </button>
            </div>
            <div className="p-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export const HowItWorksContent = () => (
  <div className="space-y-8">
    <section>
      <h4 className="text-lg font-bold mb-4 dark:text-white flex items-center gap-2">
        <Cpu className="w-5 h-5 text-brand-600" />
        Neural Forensic Engine
      </h4>
      <p className="text-black dark:text-slate-400 leading-relaxed">
        Veritas AI utilizes the <strong>Gemini 3.1 Pro</strong> multi-modal architecture. Our system doesn't just look for patterns; it understands the physics of light, the nuances of human speech, and the semantic structure of misinformation.
      </p>
    </section>
    
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {[
        { title: "Visual Artifacts", desc: "Detects pixel-level inconsistencies in lighting and shadows." },
        { title: "Semantic Analysis", desc: "Identifies logical fallacies and deceptive linguistic patterns." },
        { title: "Temporal Consistency", desc: "Analyzes video frames for unnatural movements or flickering." },
        { title: "Metadata Forensics", desc: "Scans for hidden digital signatures and manipulation history." }
      ].map((item, i) => (
        <div key={i} className="p-4 rounded-2xl bg-white/40 dark:bg-slate-800/40 border border-white/60 dark:border-white/10">
          <h5 className="font-bold text-sm mb-1 text-black dark:text-white">{item.title}</h5>
          <p className="text-xs text-black/70 dark:text-slate-400 leading-relaxed">{item.desc}</p>
        </div>
      ))}
    </div>

    <section className="bg-brand-600/5 dark:bg-brand-600/10 p-6 rounded-2xl border border-brand-600/20">
      <h4 className="font-bold mb-2 text-brand-700 dark:text-brand-400">The Verification Loop</h4>
      <p className="text-sm text-black dark:text-slate-400">
        Every analysis goes through a three-stage verification: 
        <br />
        1. <strong>Feature Extraction</strong> → 2. <strong>Cross-Reference Grounding</strong> → 3. <strong>Confidence Scoring</strong>.
      </p>
    </section>
  </div>
);

export const APIContent = () => (
  <div className="space-y-6">
    <div className="p-4 bg-slate-900 rounded-2xl font-mono text-xs text-brand-400 overflow-x-auto">
      POST /api/v1/analyze
      <br />
      Content-Type: application/json
      <br />
      Authorization: Bearer YOUR_API_KEY
    </div>
    
    <section>
      <h4 className="font-bold mb-3 text-black dark:text-white">Developer Documentation</h4>
      <p className="text-sm text-black dark:text-slate-400 mb-4">
        Integrate Veritas AI into your own applications. Our REST API supports high-throughput analysis for enterprise-level content moderation.
      </p>
      
      <div className="space-y-4">
        {[
          { method: "POST", path: "/analyze/text", desc: "Analyze text for misinformation." },
          { method: "POST", path: "/analyze/image", desc: "Perform deep forensic image check." },
          { method: "POST", path: "/analyze/video", desc: "Scan video for deepfake signatures." }
        ].map((endpoint, i) => (
          <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-white/40 dark:bg-slate-800/40 border border-white/60 dark:border-white/10">
            <span className="text-[10px] font-bold px-2 py-1 bg-brand-600 text-white rounded-md">{endpoint.method}</span>
            <code className="text-xs font-mono text-brand-600 dark:text-brand-400">{endpoint.path}</code>
            <span className="text-xs text-black/70 dark:text-slate-400 ml-auto">{endpoint.desc}</span>
          </div>
        ))}
      </div>
    </section>

    <button className="w-full py-3 bg-slate-900 dark:bg-brand-600 text-white rounded-xl font-bold text-sm hover:opacity-90 transition-all">
      Request API Access
    </button>
  </div>
);

export const ResourcesContent = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 gap-4">
      {[
        { icon: BookOpen, title: "The Deepfake Handbook", type: "Guide", size: "2.4 MB" },
        { icon: Shield, title: "Digital Literacy 2024", type: "Whitepaper", size: "1.8 MB" },
        { icon: Globe, title: "Global Misinformation Trends", type: "Report", size: "4.1 MB" }
      ].map((res, i) => (
        <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/40 dark:bg-slate-800/40 border border-white/60 dark:border-white/10 hover:bg-white/60 dark:hover:bg-slate-800/60 transition-all cursor-pointer group">
          <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900/30 rounded-xl flex items-center justify-center text-brand-600 dark:text-brand-400 group-hover:scale-110 transition-transform">
            <res.icon className="w-6 h-6" />
          </div>
          <div>
            <h5 className="font-bold text-black dark:text-white">{res.title}</h5>
            <p className="text-xs text-black/70 dark:text-slate-400">{res.type} • {res.size}</p>
          </div>
          <Zap className="w-4 h-4 text-slate-300 dark:text-slate-600 ml-auto" />
        </div>
      ))}
    </div>
    
    <div className="p-6 rounded-2xl bg-brand-600 text-white">
      <h4 className="font-bold mb-2">Educational Webinar</h4>
      <p className="text-sm opacity-90 mb-4">Join our experts next Tuesday for a live session on identifying AI-generated political ads.</p>
      <button className="bg-white text-brand-600 px-4 py-2 rounded-lg text-xs font-bold hover:bg-brand-50 transition-colors">
        Register Now
      </button>
    </div>
  </div>
);

export const AboutContent = () => (
  <div className="space-y-6">
    <div className="flex flex-col items-center text-center mb-8">
      <div className="w-20 h-20 bg-brand-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-brand-200 dark:shadow-none mb-4">
        <Shield className="text-white w-10 h-10" />
      </div>
      <h4 className="text-2xl font-display font-bold dark:text-white">Veritas AI</h4>
      <p className="text-black/70 dark:text-slate-400">Version 2.4.0 • Enterprise Edition</p>
    </div>

    <p className="text-black dark:text-slate-400 leading-relaxed text-center italic">
      "Our mission is to restore trust in digital media by providing accessible, high-precision forensic tools for everyone."
    </p>

    <div className="space-y-4 pt-4">
      <div className="flex items-center gap-3 text-black dark:text-slate-300">
        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
        <span>Powered by Gemini 3.1 Pro</span>
      </div>
      <div className="flex items-center gap-3 text-black dark:text-slate-300">
        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
        <span>ISO 27001 Certified Infrastructure</span>
      </div>
      <div className="flex items-center gap-3 text-black dark:text-slate-300">
        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
        <span>GDPR & CCPA Compliant Processing</span>
      </div>
    </div>

    <div className="pt-6 border-t border-white/20 dark:border-white/10 flex justify-center gap-8">
      <div className="text-center">
        <div className="text-xl font-bold dark:text-white">12+</div>
        <div className="text-[10px] text-black/70 dark:text-slate-500 uppercase tracking-widest">Patents</div>
      </div>
      <div className="text-center">
        <div className="text-xl font-bold dark:text-white">45</div>
        <div className="text-[10px] text-black/70 dark:text-slate-500 uppercase tracking-widest">Researchers</div>
      </div>
      <div className="text-center">
        <div className="text-xl font-bold dark:text-white">200k</div>
        <div className="text-[10px] text-black/70 dark:text-slate-500 uppercase tracking-widest">Users</div>
      </div>
    </div>
  </div>
);

export const InformationModals = ({ 
  activeModal, 
  onClose 
}: { 
  activeModal: string | null; 
  onClose: () => void; 
}) => {
  return (
    <>
      <Modal 
        isOpen={activeModal === 'how-it-works'} 
        onClose={onClose} 
        title="How it Works" 
        icon={Zap}
      >
        <HowItWorksContent />
      </Modal>

      <Modal 
        isOpen={activeModal === 'api'} 
        onClose={onClose} 
        title="API Documentation" 
        icon={Code}
      >
        <APIContent />
      </Modal>

      <Modal 
        isOpen={activeModal === 'resources'} 
        onClose={onClose} 
        title="Educational Resources" 
        icon={BookOpen}
      >
        <ResourcesContent />
      </Modal>

      <Modal 
        isOpen={activeModal === 'about'} 
        onClose={onClose} 
        title="About Veritas AI" 
        icon={Info}
      >
        <AboutContent />
      </Modal>
    </>
  );
};

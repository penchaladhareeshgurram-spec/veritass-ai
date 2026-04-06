import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Image as ImageIcon, 
  Video, 
  Upload, 
  AlertTriangle, 
  CheckCircle2, 
  Loader2,
  ArrowRight,
  RefreshCcw,
  X
} from 'lucide-react';
import { analyzeContent, AnalysisType, AnalysisResult } from '../lib/gemini';
import ReactMarkdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Detector() {
  const [activeTab, setActiveTab] = useState<AnalysisType>('text');
  const [textInput, setTextInput] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
      setResult(null);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      let content: string | File = activeTab === 'text' ? textInput : file!;
      if (activeTab === 'text' && !textInput.trim()) {
        throw new Error("Please enter some text to analyze.");
      }
      if (activeTab !== 'text' && !file) {
        throw new Error(`Please upload an ${activeTab} to analyze.`);
      }

      const analysisResult = await analyzeContent(activeTab, content);
      setResult(analysisResult);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setTextInput('');
    setFile(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
  };

  return (
    <section id="detector" className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-extrabold mb-6 tracking-tight text-black dark:text-white"
            >
              Expose the <span className="gradient-text">Invisible</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-black dark:text-slate-300 max-w-2xl mx-auto"
            >
              Our multi-modal AI engine detects deepfakes, AI-generated text, and manipulated images with industry-leading accuracy.
            </motion.p>
          </div>

          <div className="glass rounded-3xl overflow-hidden border-0">
            {/* Tabs */}
            <div className="flex border-b border-white/20 p-2 bg-white/20">
              {[
                { id: 'text', icon: FileText, label: 'Text Analysis' },
                { id: 'image', icon: ImageIcon, label: 'Image Forensics' },
                { id: 'video', icon: Video, label: 'Video Check' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as AnalysisType);
                    reset();
                  }}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-4 px-4 rounded-xl text-sm font-semibold transition-all",
                    activeTab === tab.id 
                      ? "bg-white/80 text-brand-600 shadow-sm backdrop-blur-sm" 
                      : "text-black/60 dark:text-slate-400 hover:text-black dark:hover:text-slate-200 hover:bg-white/30"
                  )}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-6 md:p-10">
              <AnimatePresence mode="wait">
                {activeTab === 'text' ? (
                  <motion.div
                    key="text-input"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-4"
                  >
                    <label className="block text-sm font-bold text-black dark:text-slate-200">Paste News Article or Claim</label>
                    <textarea
                      value={textInput}
                      onChange={(e) => setTextInput(e.target.value)}
                      placeholder="Paste the text you want to verify here..."
                      className="w-full h-48 p-4 rounded-2xl border border-white/60 dark:border-white/10 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all resize-none bg-white/40 dark:bg-slate-800/40 backdrop-blur-sm dark:text-white text-black placeholder:text-black/40 dark:placeholder:text-slate-500"
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="file-input"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-4"
                  >
                    <label className="block text-sm font-bold text-black dark:text-slate-200">
                      Upload {activeTab === 'image' ? 'Image' : 'Video'}
                    </label>
                    
                    {!previewUrl ? (
                      <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-white/60 dark:border-white/10 rounded-3xl p-12 text-center hover:border-brand-400 hover:bg-white/40 dark:hover:bg-slate-800/40 cursor-pointer transition-all group backdrop-blur-sm"
                      >
                        <div className="w-16 h-16 bg-white/60 dark:bg-slate-800/60 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-100 transition-colors">
                          <Upload className="text-slate-400 group-hover:text-brand-600 w-8 h-8" />
                        </div>
                        <p className="text-black dark:text-slate-300 font-medium">Click to upload or drag and drop</p>
                        <p className="text-xs text-black/60 dark:text-slate-500 mt-2">
                          {activeTab === 'image' ? 'JPG, PNG, WEBP (Max 10MB)' : 'MP4, MOV, WEBM (Max 50MB)'}
                        </p>
                      </div>
                    ) : (
                      <div className="relative rounded-3xl overflow-hidden border border-white/60 dark:border-white/10 bg-white/20 dark:bg-slate-800/20 backdrop-blur-sm aspect-video flex items-center justify-center">
                        {activeTab === 'image' ? (
                          <img src={previewUrl} alt="Preview" className="max-h-full object-contain" />
                        ) : (
                          <video src={previewUrl} controls className="max-h-full" />
                        )}
                        <button 
                          onClick={reset}
                          className="absolute top-4 right-4 p-2 bg-white/90 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-700 rounded-full shadow-lg transition-all"
                        >
                          <X className="w-5 h-5 text-slate-700 dark:text-white" />
                        </button>
                      </div>
                    )}
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      accept={activeTab === 'image' ? "image/*" : "video/*"}
                      className="hidden" 
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || (activeTab === 'text' ? !textInput.trim() : !file)}
                  className="w-full sm:w-auto flex-1 bg-brand-600 text-white py-4 px-8 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-brand-700 transition-all shadow-xl shadow-brand-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing Content...
                    </>
                  ) : (
                    <>
                      Start AI Analysis
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
                
                {result && (
                  <button
                    onClick={reset}
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-black dark:text-slate-200 hover:bg-white/60 dark:hover:bg-slate-800/60 backdrop-blur-sm transition-all flex items-center justify-center gap-2 border border-white/60 dark:border-white/10"
                  >
                    <RefreshCcw className="w-5 h-5" />
                    Reset
                  </button>
                )}
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 bg-red-50/60 dark:bg-red-900/20 backdrop-blur-sm border border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 rounded-2xl flex items-center gap-3"
                >
                  <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm font-medium">{error}</p>
                </motion.div>
              )}

              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-12 space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className={cn(
                      "col-span-1 md:col-span-1 rounded-3xl p-8 flex flex-col items-center justify-center text-center backdrop-blur-md border",
                      result.isFake 
                        ? "bg-red-50/60 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-100 dark:border-red-900/30" 
                        : "bg-emerald-50/60 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/30"
                    )}>
                      {result.isFake ? (
                        <AlertTriangle className="w-12 h-12 mb-4" />
                      ) : (
                        <CheckCircle2 className="w-12 h-12 mb-4" />
                      )}
                      <h3 className="text-2xl font-display font-bold mb-1">
                        {result.isFake ? "Likely Fake" : "Likely Authentic"}
                      </h3>
                      <p className="text-sm opacity-80 font-medium">Analysis Result</p>
                    </div>

                    <div className="col-span-1 md:col-span-2 glass-dark rounded-3xl p-8 text-white border-0">
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-slate-400 font-bold uppercase tracking-wider text-xs">Confidence Score</span>
                        <span className="text-3xl font-display font-bold">{result.confidence}%</span>
                      </div>
                      <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${result.confidence}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className={cn(
                            "h-full rounded-full",
                            result.isFake ? "bg-red-500" : "bg-emerald-500"
                          )}
                        />
                      </div>
                      <p className="mt-4 text-slate-400 text-sm leading-relaxed">
                        Our AI model has analyzed the content and determined a {result.confidence}% probability that this content is {result.isFake ? 'manipulated or deceptive' : 'authentic'}.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/40 dark:bg-slate-800/40 backdrop-blur-md rounded-3xl p-8 md:p-10 border border-white/60 dark:border-white/10">
                    <h4 className="text-xl font-display font-bold mb-6 flex items-center gap-2 dark:text-white">
                      <FileText className="w-5 h-5 text-brand-600" />
                      AI Reasoning & Findings
                    </h4>
                    <div className="prose prose-slate dark:prose-invert max-w-none prose-p:text-black dark:prose-p:text-slate-300 prose-p:leading-relaxed">
                      <ReactMarkdown>{result.reasoning}</ReactMarkdown>
                    </div>
                    
                    {result.evidence && result.evidence.length > 0 && (
                      <div className="mt-8 pt-8 border-t border-white/40 dark:border-white/10">
                        <h5 className="font-bold text-black dark:text-slate-200 mb-4">Key Evidence:</h5>
                        <ul className="space-y-3">
                          {result.evidence.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-black dark:text-slate-400">
                              <div className="w-5 h-5 rounded-full bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-[10px]">
                                {i + 1}
                              </div>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { Header, Footer } from './components/Layout';
import { Detector } from './components/Detector';
import Antigravity from './components/Antigravity';
import { Shield, Zap, Globe, Lock, ArrowRight, LogIn, ShieldCheck, Activity, Clock, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeProvider } from './lib/ThemeContext';

// Mock User Data
const MOCK_USER = {
  name: "Aman Sohel",
  email: "sohelaman62@gmail.com",
  role: "Security Analyst",
  lastLogin: new Date().toLocaleString(),
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aman"
};

export default function App() {
  const [isEntered, setIsEntered] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showIntroVideo, setShowIntroVideo] = useState(true);

  // Handle "Get Started" or Login
  const handleEnter = async () => {
    setIsLoading(true);
    // Simulate a secure forensic handshake/loading process
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsEntered(true);
    setIsLoading(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ThemeProvider>
      {showIntroVideo ? (
        <div className="fixed inset-0 z-50">
          <video
            src="/intro.mp4"
            autoPlay
            muted
            onEnded={() => setShowIntroVideo(false)}
            style={{ width: '100%', height: '100vh', objectFit: 'cover' }}
          />
          <button
            onClick={() => setShowIntroVideo(false)}
            className="absolute top-4 right-4 px-4 py-2 bg-black/50 text-white rounded-lg hover:bg-black/70 transition-colors"
          >
            Skip Intro
          </button>
        </div>
      ) : (
        <div className="min-h-screen flex flex-col relative transition-colors duration-300">
        {/* Background Blobs */}
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ 
              x: [0, 100, 0], 
              y: [0, 50, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-sky-200/30 dark:bg-brand-900/20 rounded-full blur-[100px]" 
          />
          <motion.div 
            animate={{ 
              x: [0, -80, 0], 
              y: [0, 100, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-brand-200/20 dark:bg-indigo-900/20 rounded-full blur-[120px]" 
          />
        </div>

        <AnimatePresence mode="wait">
          {!isEntered ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-grow flex flex-col items-center justify-center px-4 py-20 text-center relative overflow-hidden"
            >
              {/* Antigravity Background for Landing */}
              <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <Antigravity
                  count={400}
                  magnetRadius={8}
                  ringRadius={12}
                  waveSpeed={0.3}
                  waveAmplitude={1.5}
                  particleSize={1.2}
                  lerpSpeed={0.03}
                  color="#5227FF"
                  autoAnimate
                  particleVariance={2}
                  rotationSpeed={0.1}
                  depthFactor={1.2}
                  pulseSpeed={2}
                  particleShape="capsule"
                  fieldStrength={15}
                />
              </div>

              <div className="max-w-4xl mx-auto space-y-12 relative z-10">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", damping: 12 }}
                  className="w-24 h-24 bg-brand-600 rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl shadow-brand-200 dark:shadow-none mb-8"
                >
                  <ShieldCheck className="text-white w-12 h-12" />
                </motion.div>

                <div className="space-y-6">
                  <motion.h1 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-5xl md:text-8xl font-display font-extrabold tracking-tighter text-black dark:text-white"
                  >
                    VERITAS <span className="text-brand-600">AI</span>
                  </motion.h1>
                  <motion.p 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-xl md:text-2xl text-black/60 dark:text-slate-400 font-medium max-w-2xl mx-auto"
                  >
                    The Official Forensic Verification Platform for Digital Media Integrity.
                  </motion.p>
                </div>

                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
                >
                  <button 
                    onClick={handleEnter}
                    disabled={isLoading}
                    className="group relative px-10 py-5 bg-slate-900 dark:bg-brand-600 text-white rounded-2xl font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl disabled:opacity-80 disabled:cursor-not-allowed"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      {isLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Verifying...
                        </>
                      ) : (
                        <>
                          Get Started <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </span>
                    {isLoading && (
                      <motion.div 
                        layoutId="button-pulse"
                        className="absolute inset-0 bg-white/10"
                        animate={{ opacity: [0, 0.2, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}
                  </button>
                  <button 
                    onClick={() => setShowLogin(true)}
                    disabled={isLoading}
                    className="px-10 py-5 glass dark:glass-dark text-black dark:text-white rounded-2xl font-bold text-lg hover:bg-white/60 dark:hover:bg-slate-800/60 transition-all border border-white/60 dark:border-white/10 flex items-center gap-2 disabled:opacity-50"
                  >
                    <LogIn className="w-5 h-5" /> Login to Portal
                  </button>
                </motion.div>

                {/* Official Badges */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-wrap justify-center gap-8 pt-12 opacity-50 grayscale hover:grayscale-0 transition-all"
                >
                  <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-widest text-black dark:text-white">
                    <Lock className="w-4 h-4" /> End-to-End Encrypted
                  </div>
                  <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-widest text-black dark:text-white">
                    <Shield className="w-4 h-4" /> ISO 27001 Certified
                  </div>
                  <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-widest text-black dark:text-white">
                    <Globe className="w-4 h-4" /> Global Intelligence
                  </div>
                </motion.div>
              </div>

              {/* Login Modal Overlay */}
              <AnimatePresence>
                {showLogin && (
                  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setShowLogin(false)}
                      className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
                    />
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0, y: 20 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      exit={{ scale: 0.9, opacity: 0, y: 20 }}
                      className="relative w-full max-w-md glass dark:glass-dark p-8 rounded-[2.5rem] shadow-2xl border border-white/20 overflow-hidden"
                    >
                      {/* Antigravity Background */}
                      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
                        <Antigravity
                          count={300}
                          magnetRadius={6}
                          ringRadius={7}
                          waveSpeed={0.4}
                          waveAmplitude={1}
                          particleSize={1.5}
                          lerpSpeed={0.05}
                          color="#5227FF"
                          autoAnimate
                          particleVariance={1}
                          rotationSpeed={0}
                          depthFactor={1}
                          pulseSpeed={3}
                          particleShape="capsule"
                          fieldStrength={10}
                        />
                      </div>

                      <div className="relative z-10">
                        <h2 className="text-3xl font-display font-bold mb-2 dark:text-white">Welcome Back</h2>
                        <p className="text-slate-500 mb-8">Access the Veritas secure portal.</p>
                        
                        <div className="space-y-4">
                          <div className="space-y-2 text-left">
                            <label className="text-sm font-bold text-black dark:text-white ml-1">Official Email</label>
                            <input 
                              type="email" 
                              defaultValue={MOCK_USER.email}
                              className="w-full px-5 py-4 bg-white/40 dark:bg-slate-800/40 border border-white/60 dark:border-white/10 rounded-2xl outline-none focus:ring-2 focus:ring-brand-500 dark:text-white"
                            />
                          </div>
                          <div className="space-y-2 text-left">
                            <label className="text-sm font-bold text-black dark:text-white ml-1">Password</label>
                            <input 
                              type="password" 
                              defaultValue="••••••••"
                              className="w-full px-5 py-4 bg-white/40 dark:bg-slate-800/40 border border-white/60 dark:border-white/10 rounded-2xl outline-none focus:ring-2 focus:ring-brand-500 dark:text-white"
                            />
                          </div>
                          <button 
                            onClick={handleEnter}
                            disabled={isLoading}
                            className="w-full py-5 bg-brand-600 text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-brand-700 transition-all mt-4 flex items-center justify-center gap-2 disabled:opacity-80 disabled:cursor-not-allowed relative overflow-hidden"
                          >
                            {isLoading ? (
                              <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Authenticating...
                              </>
                            ) : (
                              "Sign In"
                            )}
                            {isLoading && (
                              <motion.div 
                                className="absolute inset-0 bg-white/10"
                                animate={{ opacity: [0, 0.2, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                              />
                            )}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="app"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col min-h-screen"
            >
              <Header user={MOCK_USER} onLogout={() => setIsEntered(false)} />
              
              <main className="flex-grow">
                <Detector />

                {/* Features Section */}
                <section className="py-20 bg-white dark:bg-slate-900/50 transition-colors duration-300">
                  <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                      <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-black dark:text-white">Why Trust Veritas AI?</h2>
                      <p className="text-black/70 dark:text-slate-400 max-w-2xl mx-auto">
                        We combine state-of-the-art neural networks with forensic analysis to provide the most reliable content verification system.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {[
                        {
                          icon: Zap,
                          title: "Real-time Analysis",
                          desc: "Get instant results for text, images, and videos using our optimized Gemini 3.1 inference engine."
                        },
                        {
                          icon: Globe,
                          title: "Global Grounding",
                          desc: "Our system cross-references claims with real-time web data to verify facts and identify misinformation."
                        },
                        {
                          icon: Lock,
                          title: "Privacy First",
                          desc: "Your data is processed securely and never stored. We prioritize user privacy and data integrity."
                        }
                      ].map((feature, i) => (
                        <motion.div 
                          key={i}
                          whileHover={{ y: -5 }}
                          className="p-8 rounded-3xl glass-card"
                        >
                          <div className="w-12 h-12 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-sm mb-6 border border-white/60 dark:border-white/10">
                            <feature.icon className="text-brand-600 w-6 h-6" />
                          </div>
                          <h3 className="text-xl font-bold mb-3 dark:text-white">{feature.title}</h3>
                          <p className="text-black dark:text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Stats Section */}
                <section className="py-20 bg-brand-600 text-white overflow-hidden relative">
                  <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white rounded-full blur-[120px]" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-white rounded-full blur-[120px]" />
                  </div>
                  
                  <div className="container mx-auto px-4 relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                      <div>
                        <div className="text-4xl md:text-5xl font-display font-bold mb-2">99.2%</div>
                        <div className="text-brand-100 text-sm font-medium uppercase tracking-wider">Detection Rate</div>
                      </div>
                      <div>
                        <div className="text-4xl md:text-5xl font-display font-bold mb-2">50M+</div>
                        <div className="text-brand-100 text-sm font-medium uppercase tracking-wider">Analyzed Media</div>
                      </div>
                      <div>
                        <div className="text-4xl md:text-5xl font-display font-bold mb-2">&lt; 2s</div>
                        <div className="text-brand-100 text-sm font-medium uppercase tracking-wider">Avg. Response</div>
                      </div>
                      <div>
                        <div className="text-4xl md:text-5xl font-display font-bold mb-2">24/7</div>
                        <div className="text-brand-100 text-sm font-medium uppercase tracking-wider">Live Monitoring</div>
                      </div>
                    </div>
                  </div>
                </section>
              </main>

              <Footer />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      )}
    </ThemeProvider>
  );
}

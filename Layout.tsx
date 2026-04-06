import React, { useState } from 'react';
import { Shield, Search, Info, Github, Twitter, Sun, Moon, LogIn } from 'lucide-react';
import { useTheme } from '../lib/ThemeContext';
import { InformationModals } from './InformationModals';

export function Header({ user, onLogout }: { user?: any; onLogout?: () => void }) {
  const { theme, toggleTheme } = useTheme();
  const [activeModal, setActiveModal] = useState<string | null>(null);

  return (
    <>
      <header className="sticky top-0 z-50 w-full glass">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-200">
              <Shield className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-display font-bold tracking-tight dark:text-white">
              Veritas<span className="text-brand-600">AI</span>
            </span>
          </div>
          
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-black dark:text-slate-300">
            <button 
              onClick={() => setActiveModal('how-it-works')}
              className="hover:text-brand-600 transition-colors"
            >
              How it Works
            </button>
            <button 
              onClick={() => setActiveModal('api')}
              className="hover:text-brand-600 transition-colors"
            >
              API
            </button>
            <button 
              onClick={() => setActiveModal('resources')}
              className="hover:text-brand-600 transition-colors"
            >
              Resources
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-2 text-black dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            
            {user ? (
              <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">
                <div className="hidden sm:block text-right">
                  <div className="text-xs font-bold dark:text-white leading-none">{user.name}</div>
                  <div className="text-[10px] text-slate-500 font-medium">{user.role}</div>
                </div>
                <button 
                  onClick={onLogout}
                  className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 rounded-lg transition-all"
                  title="Logout"
                >
                  <LogIn className="w-5 h-5 rotate-180" />
                </button>
              </div>
            ) : (
              <>
                <button 
                  onClick={() => setActiveModal('about')}
                  className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-medium text-black dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <Info className="w-4 h-4" />
                  About
                </button>
                <button 
                  onClick={() => document.getElementById('detector')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-slate-900 dark:bg-brand-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 dark:hover:bg-brand-700 transition-all shadow-md active:scale-95"
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <InformationModals 
        activeModal={activeModal} 
        onClose={() => setActiveModal(null)} 
      />
    </>
  );
}

export function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 mt-20 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="text-brand-600 w-6 h-6" />
              <span className="text-xl font-display font-bold tracking-tight dark:text-white">VeritasAI</span>
            </div>
            <p className="text-black dark:text-slate-400 max-w-sm mb-6">
              Empowering truth in the digital age. Our AI-driven platform helps you identify deepfakes, misinformation, and manipulated media with high precision.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-brand-600 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-brand-600 transition-colors"><Github className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-black dark:text-white">Platform</h4>
            <ul className="space-y-2 text-sm text-black dark:text-slate-400">
              <li><a href="#" className="hover:text-brand-600">Text Analysis</a></li>
              <li><a href="#" className="hover:text-brand-600">Image Forensics</a></li>
              <li><a href="#" className="hover:text-brand-600">Video Deepfake Check</a></li>
              <li><a href="#" className="hover:text-brand-600">Browser Extension</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-black dark:text-white">Company</h4>
            <ul className="space-y-2 text-sm text-black dark:text-slate-400">
              <li><a href="#" className="hover:text-brand-600">About Us</a></li>
              <li><a href="#" className="hover:text-brand-600">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-600">Terms of Service</a></li>
              <li><a href="#" className="hover:text-brand-600">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-100 dark:border-slate-800 mt-12 pt-8 text-center text-sm text-black/60 dark:text-slate-400">
          © {new Date().getFullYear()} Veritas AI. All rights reserved. Built with Gemini 3.1.
        </div>
      </div>
    </footer>
  );
}

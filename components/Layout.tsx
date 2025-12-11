import React from 'react';
import { BookOpen, Trophy, ArrowLeft } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  onHome?: () => void;
  title?: string;
  subtitle?: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, onHome, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
             {onHome && (
               <button 
                 onClick={onHome} 
                 className="mr-2 p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500"
                 aria-label="Go Back"
               >
                 <ArrowLeft className="w-5 h-5" />
               </button>
             )}
             <div className="bg-brand-600 p-2 rounded-lg">
                <BookOpen className="w-5 h-5 text-white" />
             </div>
             <div>
                <h1 className="font-bold text-slate-800 leading-tight">COMP1023</h1>
                <p className="text-xs text-slate-500 font-mono">Exam Prep</p>
             </div>
          </div>
          
          {title && (
            <div className="hidden sm:block text-right">
                <div className="text-sm font-bold text-slate-800">{title}</div>
                {subtitle && <div className="text-xs text-slate-500">{subtitle}</div>}
            </div>
          )}
        </div>
      </header>

      <main className="flex-grow p-4 sm:p-6">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 text-center text-slate-400 text-sm">
        <p>Prepare for 12 Dec 2025 • Good Luck!</p>
      </footer>
    </div>
  );
};

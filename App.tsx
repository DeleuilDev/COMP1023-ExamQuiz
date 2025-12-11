import React, { useState, useMemo, useEffect } from 'react';
import { Layout } from './components/Layout';
import { QuestionCard } from './components/QuestionCard';
import { StatsChart } from './components/StatsChart';
import { allQuestions, categories } from './data/allQuestions';
import { AppMode, GameState, Question } from './types';
import { Play, Skull, Heart, Award, ArrowRight, RotateCcw, Trophy, ChevronRight } from 'lucide-react';
import { shuffleArray } from './utils';

const INITIAL_LIVES = 3;

export default function App() {
  const [mode, setMode] = useState<AppMode>('MENU');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lives, setLives] = useState(INITIAL_LIVES);
  const [isAnswered, setIsAnswered] = useState(false);
  const [questionLimit, setQuestionLimit] = useState<number>(10); // Default to 10 questions
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    streak: 0,
    history: []
  });

  // --- Handlers ---

  const startSurvival = () => {
    // Robust Shuffle all questions
    const shuffled = shuffleArray(allQuestions);
    setActiveQuestions(shuffled);
    setCurrentIndex(0);
    setLives(INITIAL_LIVES);
    setIsAnswered(false);
    setGameState({ score: 0, correctAnswers: 0, wrongAnswers: 0, streak: 0, history: [] });
    setMode('SURVIVAL_PLAY');
  };

  const startNormal = () => {
    let filtered = allQuestions;
    if (selectedCategories.length > 0) {
      filtered = allQuestions.filter(q => selectedCategories.includes(q.category));
    }
    // Robust Shuffle
    filtered = shuffleArray(filtered);
    
    if (filtered.length === 0) {
        alert("No questions selected!");
        return;
    }

    // Apply Question Limit
    if (questionLimit < filtered.length) {
      filtered = filtered.slice(0, questionLimit);
    }

    setActiveQuestions(filtered);
    setCurrentIndex(0);
    setIsAnswered(false);
    setGameState({ score: 0, correctAnswers: 0, wrongAnswers: 0, streak: 0, history: [] });
    setMode('NORMAL_PLAY');
  };

  const handleAnswer = (isCorrect: boolean) => {
    // Update Stats
    setGameState(prev => ({
      ...prev,
      score: prev.score + (isCorrect ? 10 + prev.streak * 2 : 0),
      correctAnswers: prev.correctAnswers + (isCorrect ? 1 : 0),
      wrongAnswers: prev.wrongAnswers + (isCorrect ? 0 : 1),
      streak: isCorrect ? prev.streak + 1 : 0,
      history: [...prev.history, { questionId: activeQuestions[currentIndex].id, isCorrect }]
    }));

    // Mode Specific Logic
    if (mode === 'SURVIVAL_PLAY') {
      if (!isCorrect) {
        setLives(l => l - 1);
      }
    }
    
    setIsAnswered(true);
  };

  const handleNextQuestion = () => {
    // Check Survival Game Over (lives have already been decremented in handleAnswer)
    if (mode === 'SURVIVAL_PLAY' && lives <= 0) {
        setMode('RESULTS');
        return;
    }

    // Check End of Questions
    if (currentIndex >= activeQuestions.length - 1) {
        // End of list
        setMode('RESULTS');
        return;
    }

    // Advance
    setIsAnswered(false);
    setCurrentIndex(c => c + 1);
  };

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  // --- Renders ---

  // 1. MENU
  if (mode === 'MENU') {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 animate-in fade-in duration-700">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight">
              Ready to Ace <span className="text-brand-600">Python?</span>
            </h1>
            <p className="text-slate-500 text-lg max-w-lg mx-auto">
              Master the COMP1023 syllabus with interactive quizzes and survival challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 w-full max-w-2xl mt-8">
            {/* Normal Mode Card */}
            <button 
              onClick={() => setMode('NORMAL_SELECT')}
              className="group relative bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-brand-200 transition-all text-left"
            >
              <div className="bg-brand-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Play className="text-brand-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Study Mode</h3>
              <p className="text-slate-500 text-sm">Select topics and practice at your own pace without pressure.</p>
            </button>

            {/* Survival Mode Card */}
            <button 
              onClick={startSurvival}
              className="group relative bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-red-200 transition-all text-left"
            >
              <div className="bg-red-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Skull className="text-red-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Survival Mode</h3>
              <p className="text-slate-500 text-sm">Infinite questions. 3 Lives. How long can you last?</p>
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  // 2. CATEGORY SELECT
  if (mode === 'NORMAL_SELECT') {
    return (
      <Layout onHome={() => setMode('MENU')} title="Select Topics">
        <div className="max-w-2xl mx-auto">
          
          {/* Question Limit Section */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Number of Questions</h3>
            <div className="flex flex-wrap gap-3">
              {[5, 10, 20, 30].map(limit => (
                <button
                  key={limit}
                  onClick={() => setQuestionLimit(limit)}
                  className={`px-6 py-2 rounded-lg border font-medium transition-all ${
                    questionLimit === limit
                      ? 'bg-brand-50 border-brand-500 text-brand-700 ring-2 ring-brand-100'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-brand-300'
                  }`}
                >
                  {limit}
                </button>
              ))}
              <button
                onClick={() => setQuestionLimit(9999)}
                className={`px-6 py-2 rounded-lg border font-medium transition-all ${
                  questionLimit === 9999
                    ? 'bg-brand-50 border-brand-500 text-brand-700 ring-2 ring-brand-100'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-brand-300'
                }`}
              >
                All
              </button>
            </div>
          </div>

          <h2 className="text-lg font-bold text-slate-800 mb-4">Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className={`p-4 rounded-lg border text-left transition-all ${
                  selectedCategories.includes(cat) 
                    ? 'bg-brand-50 border-brand-500 text-brand-800 font-semibold' 
                    : 'bg-white border-slate-200 text-slate-600 hover:border-brand-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="flex justify-end gap-4 border-t border-slate-100 pt-6">
            <button 
              onClick={() => setSelectedCategories(categories)}
              className="px-6 py-3 text-sm font-semibold text-slate-500 hover:text-slate-800"
            >
              Select All Categories
            </button>
            <button 
              onClick={startNormal}
              className="px-8 py-3 bg-brand-600 text-white rounded-lg font-bold shadow-lg hover:bg-brand-700 hover:shadow-brand-500/30 transition-all flex items-center gap-2"
            >
              Start Quiz <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  // 3. PLAYING (Survival or Normal)
  if (mode === 'NORMAL_PLAY' || mode === 'SURVIVAL_PLAY') {
    const currentQuestion = activeQuestions[currentIndex];
    const isGameOver = mode === 'SURVIVAL_PLAY' && lives <= 0;
    const isLastQuestion = currentIndex >= activeQuestions.length - 1;
    
    return (
      <Layout onHome={() => setMode('MENU')}>
        <div className="max-w-2xl mx-auto pb-24">
          {/* Game HUD */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex gap-4">
                <div className="bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm flex items-center gap-2">
                    <span className="text-slate-400 text-xs font-bold uppercase">Q</span>
                    <span className="font-mono font-bold text-slate-700">
                        {currentIndex + 1}
                        {mode === 'NORMAL_PLAY' && <span className="text-slate-400">/{activeQuestions.length}</span>}
                    </span>
                </div>
                <div className="bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm flex items-center gap-2">
                    <Award className="w-4 h-4 text-yellow-500" />
                    <span className="font-mono font-bold text-slate-700">{gameState.score}</span>
                </div>
            </div>

            {mode === 'SURVIVAL_PLAY' && (
               <div className="flex items-center gap-1">
                 {[...Array(INITIAL_LIVES)].map((_, i) => (
                   <Heart 
                     key={i} 
                     className={`w-6 h-6 ${i < lives ? 'fill-red-500 text-red-500' : 'text-slate-200 fill-slate-100'}`} 
                   />
                 ))}
               </div>
            )}
          </div>

          {currentQuestion && (
            <QuestionCard 
              key={currentQuestion.id} // Force re-mount on new question
              question={currentQuestion} 
              onAnswer={handleAnswer} 
            />
          )}

          {/* Next Button - Fixed at bottom or floating below card */}
          {isAnswered && (
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-sm border-t border-slate-200 flex justify-center animate-in slide-in-from-bottom-full duration-300 z-20">
               <button 
                 onClick={handleNextQuestion}
                 className="max-w-md w-full py-4 bg-brand-600 text-white rounded-xl font-bold shadow-lg hover:bg-brand-700 hover:shadow-brand-500/30 transition-all flex items-center justify-center gap-2"
               >
                 {isGameOver || isLastQuestion ? (
                    <>Finish & View Results <Trophy className="w-5 h-5" /></>
                 ) : (
                    <>Next Question <ChevronRight className="w-5 h-5" /></>
                 )}
               </button>
            </div>
          )}
        </div>
      </Layout>
    );
  }

  // 4. RESULTS
  if (mode === 'RESULTS') {
    return (
      <Layout onHome={() => setMode('MENU')} title="Results">
        <div className="max-w-2xl mx-auto space-y-8 animate-in zoom-in-95 duration-500">
            
            {/* Header */}
            <div className="text-center">
                <div className="inline-block p-4 rounded-full bg-slate-100 mb-4">
                    {gameState.score > 50 ? <Trophy className="w-12 h-12 text-yellow-500" /> : <Award className="w-12 h-12 text-slate-400" />}
                </div>
                <h2 className="text-3xl font-bold text-slate-800">Session Complete</h2>
                <p className="text-slate-500 mt-2">Final Score: <span className="font-mono font-bold text-brand-600 text-xl">{gameState.score}</span></p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center">
                    <div className="text-3xl font-bold text-green-500 mb-1">{gameState.correctAnswers}</div>
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Correct</div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center">
                    <div className="text-3xl font-bold text-red-500 mb-1">{gameState.wrongAnswers}</div>
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Wrong</div>
                </div>
            </div>

            {/* Chart */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wide mb-4">Accuracy</h3>
                <StatsChart stats={gameState} />
            </div>

            {/* Actions */}
            <button 
                onClick={() => setMode('MENU')} 
                className="w-full py-4 bg-brand-600 text-white rounded-xl font-bold shadow-lg hover:bg-brand-700 hover:shadow-brand-500/30 transition-all flex items-center justify-center gap-2"
            >
                <RotateCcw className="w-5 h-5" /> Back to Menu
            </button>
        </div>
      </Layout>
    );
  }

  return null;
}

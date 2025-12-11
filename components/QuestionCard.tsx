import React, { useState, useMemo } from 'react';
import { Question } from '../types';
import { CheckCircle, XCircle, Eye, List, HelpCircle } from 'lucide-react';
import { shuffleArray } from '../utils';

interface QuestionCardProps {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
  showFeedback?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Randomize Options logic
  const shuffledData = useMemo(() => {
    // We now allow shuffling for Flashcards too if they have options!
    if (!question.options || question.options.length === 0) return null;

    // 1. Identify the text of the correct answer
    // For MCQ, answer is a letter 'A', 'B'. For Flashcard, answer is the Full Text or we assume the Correct Answer is provided in options.
    // However, looking at your data structure, Flashcards usually store the "Answer text" in question.answer.
    // If we add options to Flashcards, we need to ensure one of them matches question.answer OR we treat question.answer as the "Key".
    
    let correctText = "";
    
    if (question.type === 'MCQ') {
        const originalLetters = ['A', 'B', 'C', 'D', 'E', 'F'];
        const correctIndex = originalLetters.indexOf(question.answer);
        if (correctIndex !== -1 && correctIndex < question.options.length) {
            correctText = question.options[correctIndex];
        }
    } else {
        // For Flashcards converted to hybrid, we need to find which option is the correct one.
        // The data update will ensure the 'answer' field matches one of the options for checking, 
        // OR we store the correct text directly.
        // Let's assume for Flashcards, the data update puts the Correct Answer text in the options array.
        // We need a way to identify it. 
        // Strategy: In the data files, I will ensure `question.answer` text is included in `options`.
        // BUT `question.answer` for Flashcards is often a long explanation.
        // Let's rely on the fact that I will add a matching option in the data.
        
        // Simple fuzzy match or exact match:
        // Actually, for the hybrid mode to work robustly without changing the `answer` field format (which is currently long text for Flashcards),
        // I will assume the First Option provided in the data array is the Correct One (before shuffle), 
        // OR I will perform a check.
        
        // BETTER APPROACH for Flashcards: 
        // Since I'm generating the options now, I will make sure the Valid Option is semantically equivalent to question.answer.
        // To simplify logic: I will assume for Flashcards that `options[0]` is the correct answer in the raw data, 
        // and then I shuffle it here.
        if (question.type === 'Flashcard' && question.options) {
             correctText = question.options[0]; // Convention: First option in raw data is correct
        }
    }

    // 2. Shuffle the options array
    const shuffledOptions = shuffleArray(question.options);

    return {
        options: shuffledOptions,
        correctText: correctText
    };
  }, [question.id, question.options, question.answer, question.type]);

  const handleMCQSelect = (index: number) => {
    if (submitted || !shuffledData) return;
    
    setSelectedOption(index);
    setSubmitted(true);
    setRevealed(true); // Also reveal the main answer text for context
    
    // Check if the selected text matches the correct text
    const selectedText = shuffledData.options[index];
    const isCorrect = selectedText === shuffledData.correctText;
    
    onAnswer(isCorrect);
  };

  const handleFlashcardReveal = () => {
    setRevealed(true);
    setShowOptions(false); // Hide options if we go straight to reveal
  };

  const handleFlashcardGrade = (success: boolean) => {
    if (submitted) return;
    setSubmitted(true);
    onAnswer(success);
  };

  const handleShowOptions = () => {
    setShowOptions(true);
  };

  // Reset state when question changes
  React.useEffect(() => {
    setSelectedOption(null);
    setRevealed(false);
    setShowOptions(false);
    setSubmitted(false);
  }, [question.id]);

  const renderMCQOptions = () => {
    if (!shuffledData) return null;
    
    return (
        <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
        {shuffledData.options.map((opt, idx) => {
            const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
            const isSelected = selectedOption === idx;
            
            // For Hybrid Flashcards, we check against correctText. 
            // Note: If it's a pure Flashcard without MCQ logic, this might be tricky, 
            // but we are using the `shuffledData` convention where `correctText` is set.
            const isCorrectAnswer = opt === shuffledData.correctText;
            
            let btnClass = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 flex items-center justify-between group ";
            
            if (submitted) {
            if (isCorrectAnswer) btnClass += "bg-green-50 border-green-500 text-green-800 ";
            else if (isSelected && !isCorrectAnswer) btnClass += "bg-red-50 border-red-500 text-red-800 ";
            else btnClass += "bg-slate-50 border-slate-100 text-slate-400 opacity-50 ";
            } else {
            btnClass += "hover:bg-brand-50 hover:border-brand-500 border-slate-200 text-slate-700 ";
            }

            return (
            <button
                key={idx}
                onClick={() => handleMCQSelect(idx)}
                disabled={submitted}
                className={btnClass}
            >
                <div className="flex items-center">
                <span className={`w-8 h-8 flex items-center justify-center rounded-md mr-4 text-sm font-bold ${
                    submitted && isCorrectAnswer ? 'bg-green-200 text-green-800' : 
                    submitted && isSelected ? 'bg-red-200 text-red-800' :
                    'bg-slate-100 text-slate-500 group-hover:bg-brand-100 group-hover:text-brand-600'
                }`}>
                    {letters[idx]}
                </span>
                <span className="font-medium">{opt}</span>
                </div>
                
                {submitted && isCorrectAnswer && <CheckCircle className="w-5 h-5 text-green-600" />}
                {submitted && isSelected && !isCorrectAnswer && <XCircle className="w-5 h-5 text-red-600" />}
            </button>
            );
        })}
        </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden max-w-2xl w-full mx-auto transition-all duration-300">
      
      {/* Header Badge */}
      <div className="bg-slate-50 px-6 py-3 border-b border-slate-100 flex justify-between items-center">
        <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">
          {question.category}
        </span>
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${
          question.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
          question.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
          'bg-red-100 text-red-700'
        }`}>
          {question.difficulty}
        </span>
      </div>

      <div className="p-6 sm:p-8">
        {/* Question Text */}
        <h2 className="text-lg sm:text-xl font-semibold text-slate-800 mb-4 leading-relaxed">
          {question.question}
        </h2>

        {/* Code Snippet if exists */}
        {question.codeSnippet && (
          <div className="mb-6 bg-slate-900 rounded-lg p-4 overflow-x-auto">
            <pre className="font-mono text-sm text-green-400">
              {question.codeSnippet}
            </pre>
          </div>
        )}

        {/* --- MCQ VIEW (Standard) --- */}
        {question.type === 'MCQ' && renderMCQOptions()}

        {/* --- FLASHCARD VIEW --- */}
        {question.type === 'Flashcard' && (
          <div className="space-y-6">
            
            {/* Hybrid Mode: Show Options Button */}
            {!revealed && !showOptions && shuffledData && (
                <button
                    onClick={handleShowOptions}
                    className="w-full py-3 bg-white border-2 border-dashed border-brand-300 text-brand-600 rounded-lg hover:bg-brand-50 flex items-center justify-center gap-2 font-medium transition-colors mb-4"
                >
                    <List className="w-4 h-4" /> Show Options (Hint)
                </button>
            )}

            {/* Hybrid Mode: The Options (If clicked) */}
            {showOptions && renderMCQOptions()}

            {/* The Standard Reveal Answer Box */}
            <div className={`transition-all duration-300 ${revealed ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
              <div className="bg-brand-50 border-l-4 border-brand-500 p-4 rounded text-slate-800">
                <p className="font-semibold mb-2">Full Answer:</p>
                <p>{question.answer}</p>
              </div>
            </div>

            {/* Manual Reveal Button (Only if not already submitted via MCQ) */}
            {!revealed && !submitted && (
              <button
                onClick={handleFlashcardReveal}
                className="w-full py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 flex items-center justify-center gap-2 font-medium transition-colors"
              >
                <Eye className="w-4 h-4" /> Reveal Full Answer
              </button>
            )}

            {/* Self Grading Buttons (Only if revealed manually and not submitted yet) */}
            {revealed && !submitted && (
              <div className="grid grid-cols-2 gap-4 animate-in fade-in duration-300">
                <button
                  onClick={() => handleFlashcardGrade(false)}
                  className="py-3 bg-red-100 text-red-700 border border-red-200 rounded-lg hover:bg-red-200 font-bold transition-colors"
                >
                  I missed it
                </button>
                <button
                  onClick={() => handleFlashcardGrade(true)}
                  className="py-3 bg-green-100 text-green-700 border border-green-200 rounded-lg hover:bg-green-200 font-bold transition-colors"
                >
                  I got it
                </button>
              </div>
            )}
          </div>
        )}

        {/* EXPLANATION */}
        {submitted && (
          <div className="mt-6 pt-6 border-t border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wide mb-2">Explanation</h3>
            <p className="text-slate-700 leading-relaxed text-sm">
              {question.explanation}
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export type Difficulty = 'Easy' | 'Medium' | 'Hard' | 'Very Hard';

export type QuestionType = 'MCQ' | 'Flashcard';

export interface Question {
  id: string;
  category: string;
  difficulty: Difficulty;
  type: QuestionType;
  question: string;
  codeSnippet?: string; // For Python code blocks
  options?: string[]; // Only for MCQ
  answer: string; // Correct option letter (A, B...) or full text for Flashcard
  explanation: string;
}

export interface GameState {
  score: number;
  correctAnswers: number;
  wrongAnswers: number;
  streak: number;
  history: {
    questionId: string;
    isCorrect: boolean;
  }[];
}

export type AppMode = 'MENU' | 'NORMAL_SELECT' | 'NORMAL_PLAY' | 'SURVIVAL_PLAY' | 'RESULTS';

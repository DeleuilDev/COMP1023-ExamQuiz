import { Question } from '../types';

export const operationsQuestions: Question[] = [
  {
    id: 'ops-1',
    category: 'Operations',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the output of `3.0 - 4.0`?',
    options: ['-1', '-1.0', '1', 'Error'],
    answer: 'B',
    explanation: 'Both inputs are floats, so output is float.'
  },
  {
    id: 'ops-2',
    category: 'Operations',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the output of `9 // 3`?',
    options: ['3.0', '3', '0', 'Error'],
    answer: 'B',
    explanation: '// is integer (floor) division.'
  },
  {
    id: 'ops-3',
    category: 'Operations',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the output of `9 / 3`?',
    options: ['3', '3.0', '0', 'Error'],
    answer: 'B',
    explanation: 'The / operator always returns a float in Python 3.'
  },
  {
    id: 'ops-4',
    category: 'Operations',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the output of `4 ** (1 // 2)`?',
    options: ['2', '2.0', '1', '1.0'],
    answer: 'C',
    explanation: '1 // 2 is 0. 4 ** 0 is 1.'
  },
  {
    id: 'ops-5',
    category: 'Operations',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'What are the values of x, y after:\n`x, y = 3, 4`\n`y, x = x, y`',
    codeSnippet: 'x, y = 3, 4\ny, x = x, y',
    options: ['x:3, y:4', 'x:4, y:3', 'x:3, y:3', 'Error'],
    answer: 'B',
    explanation: 'Python evaluates the RHS (tuple creation) first, then assigns. It swaps the values.'
  },
  {
    id: 'ops-6',
    category: 'Operations',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the value of `xx`?',
    codeSnippet: 'xx = 7.4\nxx *= 1 + 2 + 3 + 4',
    options: ['16.4', '74.0', 'Error', '7.4'],
    answer: 'B',
    explanation: 'Augmented assignment (`*=`) evaluates the RHS expression first (1+2+3+4 = 10), then multiplies. 7.4 * 10 = 74.0.'
  },
  {
    id: 'ops-7',
    category: 'Operations',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'What is the output of `42 % -5`?',
    options: ['2', '-3', '3', '-2'],
    answer: 'B',
    explanation: 'The sign of the remainder follows the divisor (the second number). Divisor is negative, so result is negative.'
  },
  {
    id: 'ops-8',
    category: 'Operations',
    difficulty: 'Hard',
    type: 'MCQ',
    question: 'Which operator behaves differently in terms of return type (float vs int)?',
    options: ['+', '%', '//', '/'],
    answer: 'D',
    explanation: 'Division (`/`) always returns a float, even if inputs are integers that divide evenly.'
  },
  {
    id: 'ops-9',
    category: 'Operations',
    difficulty: 'Medium',
    type: 'Flashcard',
    question: 'Why is it bad practice to write `a or b and c and d or e and f` without parentheses?',
    // Correct first
    options: ['Readability & Ambiguity', 'Performance Issues', 'Causes SyntaxError', 'Memory Leaks'],
    answer: 'Readability & Ambiguity.',
    explanation: 'While Python has strict precedence (AND before OR), it is hard for humans to parse quickly. Always use parentheses for clarity.'
  }
];

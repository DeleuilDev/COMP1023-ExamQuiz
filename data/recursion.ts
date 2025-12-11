import { Question } from '../types';

export const recursionQuestions: Question[] = [
  {
    id: 'rec-1',
    category: 'Recursion',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'What is the output of this code?',
    codeSnippet: 'def go(i):\n    if i > 2: return\n    print(i, end="")\n    go(i + 1)\ngo(0)',
    options: ['012', '0123', '01', 'Error'],
    answer: 'A',
    explanation: 'Prints 0, calls go(1). Prints 1, calls go(2). Prints 2, calls go(3). go(3) returns immediately. Output: 012.'
  },
  {
    id: 'rec-2',
    category: 'Recursion',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'What happens if you swap the print and recursive call?',
    codeSnippet: 'def go(i):\n    if i > 2: return\n    go(i + 1)\n    print(i, end="")\ngo(0)',
    options: ['012', '210', '120', 'Error'],
    answer: 'B',
    explanation: 'The function dives deep first. go(0)->go(1)->go(2)->go(3)(return). Then it prints as it unwinds (comes back out): 2, then 1, then 0.'
  },
  {
    id: 'rec-3',
    category: 'Recursion',
    difficulty: 'Easy',
    type: 'Flashcard',
    question: 'Write a recursive function for sum_of_digits(n).',
    // Correct first
    options: ['n % 10 + sum_of_digits(n // 10)', 'n % 10 + sum(n // 10)', 'n // 10 + sum_of_digits(n % 10)', 'sum_of_digits(n) + n'],
    answer: 'n % 10 + sum_of_digits(n // 10)',
    explanation: 'Base case: n==0 return 0. Recursive step: take last digit (n%10) + recursion on the rest (n//10).'
  },
  {
    id: 'rec-4',
    category: 'Recursion',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'How many calls to fibonacci(5)?',
    codeSnippet: 'def fib(n):\n    if n<=1: return n\n    return fib(n-1) + fib(n-2)',
    options: ['5', '9', '15', '8'],
    answer: 'C',
    explanation: 'Naive recursion calculates the same values many times. fib(5) results in 15 calls.'
  },
  {
    id: 'rec-5',
    category: 'Recursion',
    difficulty: 'Hard',
    type: 'Flashcard',
    question: 'Concept: How would you implement a recursive calculator for "1 + 2 * 3"?',
    // Correct first
    options: ['Split by + first, then *', 'Split by * first, then +', 'Parse left to right ignoring precedence', 'Recursively evaluate parentheses only'],
    answer: 'Split by + first, then *.',
    explanation: 'Find lowest precedence operator (+) to split string. Recursively solve parts. If no +, look for *. If neither, parse int.'
  }
];

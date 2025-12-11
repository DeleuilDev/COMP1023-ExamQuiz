import { Question } from '../types';

export const functionsQuestions: Question[] = [
  {
    id: 'func-1',
    category: 'Functions',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'What is the correct order for parameters in a function definition?',
    options: [
      'Default parameters first, then non-default',
      'Non-default parameters first, then default',
      'No order required',
      'Keyword parameters first'
    ],
    answer: 'B',
    explanation: 'Non-default (positional) parameters must come before parameters with default values to prevent ambiguity.'
  },
  {
    id: 'func-2',
    category: 'Functions',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'What is returned by this function?',
    codeSnippet: 'def func():\n    res = 0\n    for i in range(10):\n        res += i',
    options: ['45', '0', 'None', 'Error'],
    answer: 'C',
    explanation: 'There is no `return` statement, so the function returns `None` by default.'
  },
  {
    id: 'func-3',
    category: 'Functions',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'How do you accept variable positional arguments?',
    options: ['*args', 'args*', '**args', 'args'],
    answer: 'A',
    explanation: '*args collects extra positional arguments into a tuple.'
  },
  {
    id: 'func-4',
    category: 'Functions',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the output?',
    codeSnippet: 'def foo(*args):\n    for item in args:\n        item += item\nl, s = ["A"], "B"\nfoo(l, s)\nprint(l, s)',
    options: ['["A"] "B"', '["A", "A"] "B"', '["A", "A"] "BB"', '["A"] "BB"'],
    answer: 'B',
    explanation: 'Lists are mutable. `item += item` modifies the list `l` in place. Strings are immutable, so `s` remains "B" in the outer scope.'
  },
  {
    id: 'func-5',
    category: 'Functions',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'Which lambda adds two numbers?',
    options: [
      'add(x,y) = lambda: x+y',
      'add = lambda x, y: x + y',
      'def add(x,y): return x+y',
      'add = lambda x, y: return x + y'
    ],
    answer: 'B',
    explanation: 'Lambda syntax is `lambda arguments: expression`.'
  },
  {
    id: 'func-6',
    category: 'Functions',
    difficulty: 'Hard',
    type: 'MCQ',
    question: 'What is the output?',
    codeSnippet: 'def func(arr=[0]):\n    arr[0] += 1\n    print(arr[0], end=" ")\nfor _ in range(3): func()',
    options: ['1 1 1', '1 2 3', '0 0 0', 'Error'],
    answer: 'B',
    explanation: 'Mutable default arguments are created ONCE when the function is defined, not every time it is called. The list persists and accumulates changes.'
  },
  {
    id: 'func-7',
    category: 'Functions',
    difficulty: 'Hard',
    type: 'Flashcard',
    question: 'How do you fix the "mutable default argument" problem?',
    // Correct first
    options: ['Use None as default', 'Use a tuple as default', 'Reassign argument at end of function', 'Use a global variable'],
    answer: 'Use None as default.',
    explanation: 'Set default to None, then check `if arg is None: arg = []` inside the function. This creates a new list every call.'
  },
  {
    id: 'func-8',
    category: 'Functions',
    difficulty: 'Hard',
    type: 'Flashcard',
    question: 'What is a "closure"?',
    // Correct first
    options: ['Inner function remembering outer variables', 'A function that executes immediately', 'A recursive function', 'A function with no return value'],
    answer: 'Inner function remembering outer variables.',
    explanation: 'When an inner function "closes over" variables from its outer scope, it retains access to them even after the outer function has finished executing.'
  }
];

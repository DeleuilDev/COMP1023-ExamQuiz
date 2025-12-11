import { Question } from '../types';

export const loopingQuestions: Question[] = [
  {
    id: 'loop-1',
    category: 'Looping',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'Give the output of the following piece of code.',
    codeSnippet: 'for i in range(11, 2, -2):\n    print(i, end=" ")',
    options: ['11 9 7 5 3 2', '11 9 7 5 3', '2 4 6 8 10', '11 8 5 2'],
    answer: 'B',
    explanation: 'range(start, stop, step). Starts at 11, subtracts 2, stops *before* 2. Sequence: 11, 9, 7, 5, 3.'
  },
  {
    id: 'loop-2',
    category: 'Looping',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'Give the output.',
    codeSnippet: 'for i in range(2):\n    for i in range(3):\n        print(i, end=" ")\n    print()',
    options: ['0 1 2 \\n 0 1 2', '0 1 2 \\n 3 4 5', 'Error', '0 0 1 1 2 2'],
    answer: 'A',
    explanation: 'The inner loop variable `i` shadows and reuses the variable name from the outer loop, but the logic simply runs the inner loop (0, 1, 2) twice.'
  },
  {
    id: 'loop-3',
    category: 'Looping',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'Does the else block run here?',
    codeSnippet: 'for i in range(3):\n    if i == 1:\n        continue\nelse:\n    print("Done")',
    options: ['Yes', 'No', 'Error', 'Only if i == 1'],
    answer: 'A',
    explanation: 'The `else` block of a loop runs if the loop completes normally (i.e., not interrupted by `break`). `continue` does not prevent `else` from running.'
  },
  {
    id: 'loop-4',
    category: 'Looping',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the output?',
    codeSnippet: 'for i in range(3):\n    i = "Python"\nprint(i)',
    options: ['2', 'Python', 'Error', '0'],
    answer: 'B',
    explanation: 'Loop variables persist after the loop ends in Python. In the last iteration (i=2), i is reassigned to "Python", so that is the final value.'
  },
  {
    id: 'loop-5',
    category: 'Looping',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the output?',
    codeSnippet: 'for i in range(5):\n    i += 2\n    print(i, end=" ")\nprint(i)',
    options: ['2 3 4 5 6 6', '0 1 2 3 4 4', '2 3 4 5 6 4', 'Error'],
    answer: 'A',
    explanation: 'Modifying the loop variable `i` inside the loop does *not* affect the `range` iterator for the next step. It prints i+2 each time. The final print is the last modified value (4+2=6).'
  },
  {
    id: 'loop-6',
    category: 'Looping',
    difficulty: 'Hard',
    type: 'MCQ',
    question: 'How many pairs of numbers are printed?',
    codeSnippet: 'for i in range(3):\n    for j in range(3):\n        if i == j == 1:\n            break\n        print(i, j)',
    options: ['9', '8', '7', '6'],
    answer: 'C',
    explanation: 'i=0: prints (0,0), (0,1), (0,2). i=1: prints (1,0), then BREAKS inner loop at (1,1). i=2: prints (2,0), (2,1), (2,2). Total 3 + 1 + 3 = 7.'
  }
];
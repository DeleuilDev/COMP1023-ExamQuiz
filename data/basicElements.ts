import { Question } from '../types';

export const basicElementsQuestions: Question[] = [
  {
    id: 'basic-1',
    category: 'Basic Elements',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'What is the correct way to write a single-line comment in Python?',
    options: ['// Comment', '# Comment', '<!-- Comment -->', '/* Comment */'],
    answer: 'B',
    explanation: 'Python uses # for single-line comments.'
  },
  {
    id: 'basic-2',
    category: 'Basic Elements',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'Why is `if __name__ == "__main__":` used?',
    options: ['Ensure code runs only when executed directly', 'Declare a function', 'Create a loop', 'Define a global variable'],
    answer: 'A',
    explanation: 'It allows a file to act as both a reusable module (imported) and a standalone script. It prevents code execution during import.'
  },
  {
    id: 'basic-3',
    category: 'Basic Elements',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'What is the output of `print(type(1000000) == type(0.5))`?',
    options: ['True', 'False', 'Error', 'None'],
    answer: 'B',
    explanation: '1000000 is an `int`. 0.5 is a `float`. Their types are not equal.'
  },
  {
    id: 'basic-4',
    category: 'Basic Elements',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the output of `0.1 + 0.2 != 0.3`?',
    options: ['True', 'False', 'None', 'Error'],
    answer: 'A',
    explanation: 'True. Floating point arithmetic errors make 0.1 + 0.2 slightly larger than 0.3 (0.30000000000000004).'
  },
  {
    id: 'basic-5',
    category: 'Basic Elements',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the output of `print(True + True + False)`?',
    options: ['2', '1', 'Error', 'True'],
    answer: 'A',
    explanation: 'Booleans act as integers: True=1, False=0. 1 + 1 + 0 = 2.'
  },
  {
    id: 'basic-6',
    category: 'Basic Elements',
    difficulty: 'Hard',
    type: 'MCQ',
    question: 'Which expression evaluates to True?',
    options: ['bool("False")', 'bool(0)', 'bool([])', 'bool(None)'],
    answer: 'A',
    explanation: 'Any non-empty string evaluates to True, even if the text is "False". 0, empty lists, and None are Falsy.'
  },
  {
    id: 'basic-7',
    category: 'Basic Elements',
    difficulty: 'Hard',
    type: 'MCQ',
    question: 'What happens when you try to modify an immutable type (like a tuple or string)?',
    options: ['Creates new object', 'Raises TypeError', 'Silently fails', 'Works if nested'],
    answer: 'B',
    explanation: 'It raises a TypeError (e.g., `str` object does not support item assignment).'
  }
];
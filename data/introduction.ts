import { Question } from '../types';

export const introductionQuestions: Question[] = [
  {
    id: 'intro-1',
    category: 'Introduction',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'How many bits are in one byte?',
    options: ['4', '8', '16', '1024'],
    answer: 'B',
    explanation: 'A byte is defined as a unit of digital information consisting of 8 bits. 1 KB = 1024 bytes.'
  },
  {
    id: 'intro-2',
    category: 'Introduction',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'Which part of a computer is responsible for executing instructions?',
    options: ['Main Memory', 'CPU', 'Hard drive', 'Monitor'],
    answer: 'B',
    explanation: 'The CPU (Central Processing Unit) is the "brain" executing instructions. RAM stores data temporarily, HDD stores it continuously.'
  },
  {
    id: 'intro-3',
    category: 'Introduction',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'Which of the following is NOT a kind of programming language?',
    options: ['C++', 'Rust', 'English', 'Python'],
    answer: 'C',
    explanation: 'English is a natural language with ambiguity. Programming languages must have strict syntax and rules.'
  },
  {
    id: 'intro-4',
    category: 'Introduction',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'Which programming language category is closest to human language?',
    options: ['Machine languages', 'Assembly languages', 'High-level languages', 'Binary languages'],
    answer: 'C',
    explanation: 'High-level languages (Python, Java) abstract away hardware details and use English-like syntax.'
  },
  {
    id: 'intro-5',
    category: 'Introduction',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'Which of the following is an example of an algorithm?',
    options: ['A computer\'s hard drive', 'A step-by-step recipe for baking a cake', 'A Python program', 'A keyboard'],
    answer: 'B',
    explanation: 'An algorithm is a clear, step-by-step sequence of instructions. A recipe is an algorithm. A program is an implementation of one.'
  },
  {
    id: 'intro-6',
    category: 'Introduction',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the main advantage of a compiled program over an interpreted one?',
    options: ['It is easier to write', 'It runs faster', 'It is more portable', 'It can handle larger datasets'],
    answer: 'B',
    explanation: 'Compiled programs are translated to machine code before execution, allowing for optimization and speed. Interpreters translate line-by-line.'
  },
  {
    id: 'intro-7',
    category: 'Introduction',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the maximum number of different values that can be represented with 8 bits?',
    options: ['8', '64', '128', '256'],
    answer: 'D',
    explanation: '2^8 = 256. Values range from 0 to 255.'
  },
  {
    id: 'intro-8',
    category: 'Introduction',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'In Python, what happens if you try to run `print("Hello")` but misspell `print` as `pritn`?',
    options: ['It runs and prints', 'Syntax Error', 'Runtime Error', 'Prints blank line'],
    answer: 'C',
    explanation: 'It causes a Runtime Error (NameError). The syntax structure is valid (function call), but the name `pritn` is not defined.'
  },
  {
    id: 'intro-9',
    category: 'Introduction',
    difficulty: 'Hard',
    type: 'MCQ',
    question: 'Why is machine language not portable across different hardware?',
    options: ['It is too complex', 'It is specific to the hardware\'s architecture', 'It uses high-level constructs', 'It is interpreted'],
    answer: 'B',
    explanation: 'Machine language consists of binary instructions corresponding directly to a specific CPU instruction set (e.g., x86 vs ARM).'
  },
  {
    id: 'intro-10',
    category: 'Introduction',
    difficulty: 'Hard',
    type: 'Flashcard',
    question: 'High-level languages abstract away hardware details. What is the trade-off of abstractions?',
    // Correct answer first for hybrid shuffle logic
    options: ['Efficiency/Speed vs. Ease of Use', 'Hardware vs. Software', 'Cost vs. Time', 'Syntax vs. Semantics'],
    answer: 'Efficiency/Speed vs. Ease of Use.',
    explanation: 'Pros: Efficiency in development, accessibility. Cons: "Blind spots" (hiding critical details), performance overhead, lack of low-level control.'
  }
];

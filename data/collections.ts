import { Question } from '../types';

export const collectionsQuestions: Question[] = [
  {
    id: 'col-1',
    category: 'Collections',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'What is the type of `(4)`?',
    options: ['tuple', 'int', 'list', 'set'],
    answer: 'B',
    explanation: 'Parentheses without commas are just mathematical grouping. (4) evaluates to the integer 4. A tuple requires a comma: `(4,)`.'
  },
  {
    id: 'col-2',
    category: 'Collections',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'What is the type of `4,`?',
    options: ['int', 'tuple', 'list', 'Error'],
    answer: 'B',
    explanation: 'The comma creates the tuple, not the parentheses. `4,` is a tuple containing one element.'
  },
  {
    id: 'col-3',
    category: 'Collections',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the result of `list({1: 2, 3: "hehe", 5: 4})`?',
    options: [
      '[1, 2, 3, "hehe", 5, 4]',
      '[2, "hehe", 4]',
      '[1, 3, 5]',
      'Error'
    ],
    answer: 'C',
    explanation: 'Iterating over a dictionary (or converting it to a list) iterates over its Keys.'
  },
  {
    id: 'col-4',
    category: 'Collections',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'Evaluate: `[1, 2] < [1, 2, -999]`',
    options: ['True', 'False', 'Error', 'None'],
    answer: 'A',
    explanation: 'Lists are compared lexicographically. The first list is a prefix of the second, making it "smaller" (like "a" comes before "an").'
  },
  {
    id: 'col-5',
    category: 'Collections',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'Evaluate: `[1, 2, 3] == 4, 5, 6`',
    options: ['False', 'True', '(False, 5, 6)', 'Error'],
    answer: 'C',
    explanation: 'Operator precedence: commas have lower precedence. It is interpreted as `([1, 2, 3] == 4), 5, 6`.'
  },
  {
    id: 'col-6',
    category: 'Collections',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the result of `list(range(10, -1, -1))`?',
    options: [
      '[10, 9, ... 1]',
      '[10, 9, ... 0]',
      '[10, 9, ... -1]',
      '[]'
    ],
    answer: 'B',
    explanation: 'Start at 10, step -1, stop strictly before -1 (so stop at 0).'
  },
  {
    id: 'col-7',
    category: 'Collections',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is `[1, 2, 3][::-1]`?',
    options: ['[1, 2, 3]', '[3, 2, 1]', '[3, 2]', 'Error'],
    answer: 'B',
    explanation: 'This is the idiomatic way to reverse a list using slicing.'
  },
  {
    id: 'col-8',
    category: 'Collections',
    difficulty: 'Hard',
    type: 'MCQ',
    question: 'Evaluate: `"" in []`',
    options: ['True', 'False', 'Error', 'None'],
    answer: 'B',
    explanation: 'Checks if empty string is an element of empty list. False.'
  },
  {
    id: 'col-9',
    category: 'Collections',
    difficulty: 'Hard',
    type: 'MCQ',
    question: 'What is `[[]] * 3`?',
    options: ['[[], [], []] (distinct lists)', '[[], [], []] (references to same list)', 'Error', '[[3]]'],
    answer: 'B',
    explanation: 'List multiplication creates a shallow copy. All three elements refer to the SAME empty list object.'
  },
  {
    id: 'col-10',
    category: 'Collections',
    difficulty: 'Hard',
    type: 'MCQ',
    question: 'What is the output of this dict comprehension?',
    codeSnippet: '{x: x for x in ([0], [2])}',
    options: ['{0: 0, 2: 2}', '{[0]: [0], [2]: [2]}', 'Error', '{0, 2}'],
    answer: 'C',
    explanation: 'TypeError. Dictionary keys must be hashable (immutable). Lists are mutable and cannot be keys.'
  }
];
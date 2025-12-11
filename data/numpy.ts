import { Question } from '../types';

export const numpyQuestions: Question[] = [
  {
    id: 'np-1',
    category: 'NumPy',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'How do you create a 3x5 array of zeros?',
    options: [
      'np.zeros(3, 5)',
      'np.zeros([3, 5])',
      'np.zeros((3, 5))',
      'np.array(3, 5)'
    ],
    answer: 'C',
    explanation: 'np.zeros takes a *tuple* (or list) as the shape argument.'
  },
  {
    id: 'np-2',
    category: 'NumPy',
    difficulty: 'Easy',
    type: 'Flashcard',
    question: 'Function to get the maximum element of a numpy array?',
    // Correct first
    options: ['np.max(arr) or arr.max()', 'np.maximum(arr)', 'arr.biggest()', 'max_val(arr)'],
    answer: 'np.max(arr) or arr.max()',
    explanation: 'Both the top-level function and the method work.'
  },
  {
    id: 'np-3',
    category: 'NumPy',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'If `arr` has shape (2, 4), what is `arr.T` shape?',
    options: ['(2, 4)', '(4, 2)', '(8,)', '(2, 2)'],
    answer: 'B',
    explanation: 'Transpose flips the dimensions.'
  },
  {
    id: 'np-4',
    category: 'NumPy',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'Broadcasting: If A is (4,5,6), which can be added to it?',
    options: [
      'B (4, 5)',
      'B (4, 1)',
      'B (5, 3)',
      'B (5, 1)'
    ],
    answer: 'D',
    explanation: 'Broadcasting aligns dimensions from the right. (4,5,6) + (5,1) -> (5,1) becomes (1,5,1) to match rightmost, then expands. Actually, (5,1) aligns with (5,6). It broadcasts 1 to 6. Then the 4 is handled.'
  },
  {
    id: 'np-5',
    category: 'NumPy',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'Which is correct to check if two arrays are IDENTICAL?',
    options: [
      'arr1 == arr2',
      'arr1 is arr2',
      '(arr1 == arr2).all()',
      'arr1.equals(arr2)'
    ],
    answer: 'C',
    explanation: '`==` returns a boolean array. You need `.all()` to check if every element is True.'
  }
];

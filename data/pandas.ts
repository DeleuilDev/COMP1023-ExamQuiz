import { Question } from '../types';

export const pandasQuestions: Question[] = [
  {
    id: 'pd-1',
    category: 'Pandas',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'What is the default dtype for `Series([42, 74])`?',
    options: ['int64', 'float64', 'object', 'int32'],
    answer: 'A',
    explanation: 'Pandas defaults to int64 for integer data.'
  },
  {
    id: 'pd-2',
    category: 'Pandas',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'What is the default dtype for `Series([42, 74.0])`?',
    options: ['int64', 'float64', 'object', 'mixed'],
    answer: 'B',
    explanation: 'Presence of a float forces the entire series to float64.'
  },
  {
    id: 'pd-3',
    category: 'Pandas',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'How does `.iloc[0]` access data?',
    options: [
      'By label (index name)',
      'By integer position (0-based)',
      'By value',
      'Randomly'
    ],
    answer: 'B',
    explanation: 'iloc stands for "integer location".'
  },
  {
    id: 'pd-4',
    category: 'Pandas',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'How does `.loc[0]` access data?',
    options: [
      'By integer position',
      'By label (index name)',
      'By value',
      'It throws an error'
    ],
    answer: 'B',
    explanation: 'loc accesses by label. If the label 0 exists, it retrieves it. If not, KeyError.'
  },
  {
    id: 'pd-5',
    category: 'Pandas',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'Diff between `iloc[0:2]` and `loc[0:2]` (assuming integer index)?',
    options: [
      'No difference',
      'iloc excludes end, loc includes end',
      'iloc includes end, loc excludes end',
      'loc cannot slice'
    ],
    answer: 'B',
    explanation: 'Python/NumPy slicing (`iloc`) is exclusive of the stop index. Pandas label slicing (`loc`) is INCLUSIVE of the stop bound.'
  },
  {
    id: 'pd-6',
    category: 'Pandas',
    difficulty: 'Medium',
    type: 'Flashcard',
    question: 'Concept: DataFrame Rows vs Columns',
    // Correct first
    options: ['Rows = Data points/Observations, Columns = Attributes/Features', 'Rows = Attributes, Columns = Data points', 'They are strictly interchangeable', 'Pandas uses a 3D structure'],
    answer: 'Rows = Data points. Columns = Attributes.',
    explanation: 'Conventionally, each row is an observation, and columns are the features/variables of that observation.'
  }
];

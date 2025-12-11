import { Question } from '../types';

export const matplotlibQuestions: Question[] = [
  {
    id: 'plt-1',
    category: 'Matplotlib',
    difficulty: 'Easy',
    type: 'Flashcard',
    question: 'What is a "Figure" vs an "Axes"?',
    // Correct first
    options: ['Figure = Whole window. Axes = Single plot area.', 'Figure = Plot area. Axes = Window.', 'They are the same thing.', 'Axes is only for 3D plots.'],
    answer: 'Figure = Whole window. Axes = Single plot area.',
    explanation: 'A Figure can contain multiple Axes (subplots). The Axes contains the x/y axis, data, title, etc.'
  },
  {
    id: 'plt-2',
    category: 'Matplotlib',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'How do you create a figure with 2x2 subplots?',
    options: [
      'plt.subplots(2, 2)',
      'plt.figure(2, 2)',
      'plt.plot(2, 2)',
      'plt.axes(2, 2)'
    ],
    answer: 'A',
    explanation: 'fig, axs = plt.subplots(rows, cols) is the standard way.'
  },
  {
    id: 'plt-3',
    category: 'Matplotlib',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'Which function creates a Scatter Plot?',
    options: ['plt.plot', 'plt.scatter', 'plt.bar', 'plt.stem'],
    answer: 'B',
    explanation: 'plt.scatter(x, y) creates a scatter plot.'
  },
  {
    id: 'plt-4',
    category: 'Matplotlib',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'Which function creates a Histogram?',
    options: ['plt.bar', 'plt.hist', 'plt.histo', 'plt.distribution'],
    answer: 'B',
    explanation: 'plt.hist(data, bins=...) creates a histogram to show distribution.'
  },
  {
    id: 'plt-5',
    category: 'Matplotlib',
    difficulty: 'Hard',
    type: 'Flashcard',
    question: 'Code: Set the title and x-label using OOP style (ax object).',
    // Correct first
    options: ['ax.set_title() and ax.set_xlabel()', 'plt.title() and plt.xlabel()', 'ax.title() and ax.xlabel()', 'fig.title() and fig.xlabel()'],
    answer: 'ax.set_title("...") and ax.set_xlabel("...")',
    explanation: 'In OOP style, we call setters on the axes object (set_title), unlike pyplot style (plt.title).'
  },
  {
    id: 'plt-6',
    category: 'Matplotlib',
    difficulty: 'Hard',
    type: 'Flashcard',
    question: 'How to rotate x-axis labels?',
    // Correct first
    options: ['Use rotation=X in set_xticks', 'Use angle=X in set_xticks', 'Use deg=X in set_xticks', 'Manually rotate the image'],
    answer: 'ax.set_xticks(x, labels, rotation=60)',
    explanation: 'Use the `rotation` keyword argument in set_xticks (or plt.xticks).'
  }
];

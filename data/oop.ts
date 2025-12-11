import { Question } from '../types';

export const oopQuestions: Question[] = [
  {
    id: 'oop-1',
    category: 'OOP',
    difficulty: 'Easy',
    type: 'Flashcard',
    question: 'Define a Dog class with a bark() method.',
    // Correct first
    options: [
        'class Dog:\n  def __init__(self, name):\n    self.name = name\n  def bark(self):\n    print("Woof")',
        'class Dog:\n  function bark() { print("Woof") }',
        'def Dog():\n  print("Woof")',
        'class Dog(self):\n  def bark(): print("Woof")'
    ],
    answer: 'class Dog:\n  def __init__(self, name):\n    self.name = name\n  def bark(self):\n    print("Woof")',
    explanation: 'Classes require __init__ for setup and self as the first argument in methods.'
  },
  {
    id: 'oop-2',
    category: 'OOP',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'Why do we often use `self.__variable` in Python classes?',
    options: [
      'To make it global',
      'To make it "private" (name mangling)',
      'To make it faster',
      'It is a typo'
    ],
    answer: 'B',
    explanation: 'Double underscore prefix triggers name mangling, making it harder (though not impossible) to access from outside, effectively making it private.'
  },
  {
    id: 'oop-3',
    category: 'OOP',
    difficulty: 'Medium',
    type: 'Flashcard',
    question: 'How do you raise an error if a password is wrong?',
    // Correct first
    options: ['raise ValueError("Incorrect")', 'throw ValueError("Incorrect")', 'return ValueError("Incorrect")', 'exit("Incorrect")'],
    answer: 'raise ValueError("Incorrect password")',
    explanation: 'Use the `raise` keyword followed by an Exception class (like ValueError).'
  },
  {
    id: 'oop-4',
    category: 'OOP',
    difficulty: 'Hard',
    type: 'MCQ',
    question: 'What is the problem with duplicate code checks (e.g. password verification) in multiple methods?',
    options: [
      'It is slower',
      'Harder to maintain/modify',
      'Python forbids it',
      'No problem'
    ],
    answer: 'B',
    explanation: 'DRY (Don\'t Repeat Yourself). If logic changes, you have to update it in multiple places. Refactor into a private helper method.'
  }
];

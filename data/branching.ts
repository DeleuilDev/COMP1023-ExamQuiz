import { Question } from '../types';

export const branchingQuestions: Question[] = [
  {
    id: 'branch-1',
    category: 'Branching',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'What will be printed if the user inputs "Python"?',
    codeSnippet: 'language = input("Enter a programming language: ")\nif language == "Python":\n    print("Great choice!")\nelif language == "python":\n    print("Interesting language!")\nprint("wow!")',
    options: [
      'Great choice! <new line> wow!',
      'Great choice!',
      'Interesting language!',
      'Interesting language! <new line> wow!'
    ],
    answer: 'A',
    explanation: 'The input matches "Python", triggering the first if condition. The final print("wow!") is unindented, so it runs regardless of the condition.'
  },
  {
    id: 'branch-2',
    category: 'Branching',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'What is the key difference between = and == in Python conditional statements?',
    options: [
      '= is for comparison, == is for assignment',
      '= is for assignment, == is for comparison',
      'They are interchangeable',
      '= works in if statements, == works in match-case',
      '= leads to an error while == does not'
    ],
    answer: 'E',
    explanation: 'Using = in a condition causes a SyntaxError in Python. == is the equality comparison operator.'
  },
  {
    id: 'branch-3',
    category: 'Branching',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'What does the _ wildcard in match-case represent?',
    options: [
      'A variable that can take any value',
      'The default case when no other cases match',
      'A syntax error if used',
      'Both A and B'
    ],
    answer: 'D',
    explanation: 'It acts as a wildcard to match anything (default case) and technically binds to a variable named _ (though conventionally unused).'
  },
  {
    id: 'branch-4',
    category: 'Branching',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'Which of the following match-case structures will raise an error?',
    options: [
      'case "red": ...',
      'case 1 | 3 | 5: ...',
      'case _: ... followed by case 10: ...',
      'case "apple": ...'
    ],
    answer: 'C',
    explanation: 'The wildcard _ matches everything, making subsequent cases unreachable. Python raises a SyntaxError if case _ is not the last case.'
  },
  {
    id: 'branch-5',
    category: 'Branching',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the output of the following code?',
    codeSnippet: 'num = 1\nif num == 0:\n    num = 4\nif num == 1:\n    num = 3\nif num == 2:\n    num = 2\nif num == 3:\n    num = 1\nif num == 4:\n    num = 0\nprint(num)',
    options: ['0', '1', '2', '3'],
    answer: 'B',
    explanation: 'Since these are all independent `if` statements (not `elif`), they run sequentially. num starts at 1 -> becomes 3. Then `if num == 3` runs -> becomes 1.'
  },
  {
    id: 'branch-6',
    category: 'Branching',
    difficulty: 'Medium',
    type: 'Flashcard',
    question: 'Write a one-line equivalent of this code using a ternary operator:',
    codeSnippet: 'if num % 2 == 0:\n    print("even")\nelse:\n    print("odd")',
    // Correct first
    options: [
        'print("even" if num % 2 == 0 else "odd")',
        'print("even" ? num % 2 == 0 : "odd")', 
        'print(num % 2 == 0 and "even" or "odd")',
        'if num % 2 == 0: print("even") else: print("odd")'
    ],
    answer: 'print("even" if num % 2 == 0 else "odd")',
    explanation: 'Python ternary syntax is: value_if_true if condition else value_if_false.'
  },
  {
    id: 'branch-7',
    category: 'Branching',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the output of the following code?',
    codeSnippet: 'a = 5\nb = 9\nc = 4\nsecret = a if a > b and a > c else (b if b > c else c)\nprint(secret)',
    options: ['5', '9', '4', 'Syntax Error'],
    answer: 'B',
    explanation: 'This logic effectively finds the maximum of a, b, and c. Since b (9) is the largest, it prints 9.'
  },
  {
    id: 'branch-8',
    category: 'Branching',
    difficulty: 'Hard',
    type: 'MCQ',
    question: 'What is the output?',
    codeSnippet: 'grade = "A"\nprint("your GPA should be: " + "4.3" if grade == "A+" else "4.0")',
    options: [
      '"your GPA should be: 4.3"',
      '"your GPA should be: 4.0"',
      '"4.3"',
      '"4.0"'
    ],
    answer: 'D',
    explanation: 'Operator precedence: + binds tighter than the ternary if-else. It evaluates ("your... " + "4.3") if grade=="A+" else "4.0". Since grade is not A+, it returns the else part: "4.0".'
  },
  {
    id: 'branch-9',
    category: 'Branching',
    difficulty: 'Very Hard',
    type: 'MCQ',
    question: 'What is the output if input is 114?',
    codeSnippet: 'num = int(input())\n_ = 3\nprint(_)\nmatch num:\n    case 1: print("1")\n    case 2: print("2")\n    case _: print(_); _ = 514\nprint(_)',
    options: ['3, 3, 3', '3, 114, 514', '3, 3, 514', '3, 114, 114'],
    answer: 'C',
    explanation: 'The `case _:` acts as a wildcard and does NOT assign the value of num to the variable `_` in the outer scope. Inside the block, `print(_)` uses the existing variable (3). Then `_` is updated to 514.'
  }
];

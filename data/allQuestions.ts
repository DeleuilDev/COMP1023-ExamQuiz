import { Question } from '../types';
import { introductionQuestions } from './introduction';
import { basicElementsQuestions } from './basicElements';
import { operationsQuestions } from './operations';
import { branchingQuestions } from './branching';
import { loopingQuestions } from './looping';
import { collectionsQuestions } from './collections';
import { functionsQuestions } from './functions';
import { recursionQuestions } from './recursion';
import { oopQuestions } from './oop';
import { numpyQuestions } from './numpy';
import { pandasQuestions } from './pandas';
import { matplotlibQuestions } from './matplotlib';

export const allQuestions: Question[] = [
  ...introductionQuestions,
  ...basicElementsQuestions,
  ...operationsQuestions,
  ...branchingQuestions,
  ...loopingQuestions,
  ...collectionsQuestions,
  ...functionsQuestions,
  ...recursionQuestions,
  ...oopQuestions,
  ...numpyQuestions,
  ...pandasQuestions,
  ...matplotlibQuestions
];

export const categories = Array.from(new Set(allQuestions.map(q => q.category)));

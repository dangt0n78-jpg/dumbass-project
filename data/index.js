import { numberTheoryTopics } from './number-theory.js';
import { syntaxStlTopics } from './syntax-stl.js';
import { commonFunctionsTopics } from './common-functions.js';
import { tleOptimizationTopics } from './tle-optimization.js';

export const CATEGORIES = [
  { id: 'number-theory', label: 'Lý thuyết số' },
  { id: 'syntax-stl', label: 'Syntax & STL' },
  { id: 'common-functions', label: 'Hàm hay dùng' },
  { id: 'tle-optimization', label: 'Tối ưu tránh TLE' }
];

export const TOPICS = [
  ...numberTheoryTopics,
  ...syntaxStlTopics,
  ...commonFunctionsTopics,
  ...tleOptimizationTopics
];

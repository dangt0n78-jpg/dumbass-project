import { numberTheoryTopics } from './number-theory.js';
import { syntaxStlTopics } from './syntax-stl.js';
import { commonFunctionsTopics } from './common-functions.js';
import { tleOptimizationTopics } from './tle-optimization.js';
import { ptitCppBasicTopics } from './ptit-cpp-basic.js';
import { ptitStringsTopics } from './ptit-strings.js';
import { ptitArraysPointersTopics } from './ptit-arrays-pointers.js';
import { ptitStructsTopics } from './ptit-structs.js';
import { ptitOopTopics } from './ptit-oop.js';
import { ptitSortingSearchingTopics } from './ptit-sorting-searching.js';
import { ptitDsaCoreTopics } from './ptit-dsa-core.js';

export const CATEGORIES = [
  { id: 'number-theory', label: 'Lý thuyết số', group: 'C++ Thi Đấu' },
  { id: 'syntax-stl', label: 'Syntax & STL', group: 'C++ Thi Đấu' },
  { id: 'common-functions', label: 'Hàm hay dùng', group: 'C++ Thi Đấu' },
  { id: 'tle-optimization', label: 'Tối ưu tránh TLE', group: 'C++ Thi Đấu' },
  { id: 'ptit-cpp-basic', label: 'C++ Cơ bản (PTIT)', group: 'Lộ Trình C++ & DSA PTIT' },
  { id: 'ptit-strings', label: 'Xâu ký tự (PTIT)', group: 'Lộ Trình C++ & DSA PTIT' },
  { id: 'ptit-arrays-pointers', label: 'Mảng & Con trỏ (PTIT)', group: 'Lộ Trình C++ & DSA PTIT' },
  { id: 'ptit-structs', label: 'Struct (PTIT)', group: 'Lộ Trình C++ & DSA PTIT' },
  { id: 'ptit-oop', label: 'OOP C++ (PTIT)', group: 'Lộ Trình C++ & DSA PTIT' },
  { id: 'ptit-sorting-searching', label: 'Sắp xếp & Tìm kiếm', group: 'Lộ Trình C++ & DSA PTIT' },
  { id: 'ptit-dsa-core', label: 'DSA Trọng tâm (PTIT)', group: 'Lộ Trình C++ & DSA PTIT' }
];

export const TOPICS = [
  ...numberTheoryTopics,
  ...syntaxStlTopics,
  ...commonFunctionsTopics,
  ...tleOptimizationTopics,
  ...ptitCppBasicTopics,
  ...ptitStringsTopics,
  ...ptitArraysPointersTopics,
  ...ptitStructsTopics,
  ...ptitOopTopics,
  ...ptitSortingSearchingTopics,
  ...ptitDsaCoreTopics
];

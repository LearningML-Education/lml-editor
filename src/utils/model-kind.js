export const isSequentialModel = (model) => model?.getAlgorithmName?.() === 'LMLSequential';

const SELECTOR_KEYS = {
  LMLSequential: 'ann',
  KNN: 'knn',
  NaiveBayes: 'nb'
};

/** Opción del selector de algoritmos que corresponde a un modelo. */
export const selectorKey = (model) => SELECTOR_KEYS[model?.getAlgorithmName?.()] || 'ann';

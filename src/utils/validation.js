/** Porcentaje máximo de muestras que se puede reservar para validación. */
export const MAX_VALIDATION_PERCENTAGE = 90;

/**
 * Porcentaje de validación con el que se debe entrenar.
 *
 * lml-algorithms redondea hacia abajo las muestras reservadas y falla si
 * resultan 0. En ese caso devuelve 0: se entrena sin validación.
 *
 * @param {number} totalExamples ejemplos del dataset, sumando todas las clases
 * @param {number} percentage porcentaje elegido por el usuario
 * @returns {number}
 */
export const usableValidationPercentage = (totalExamples, percentage) => {
  if (!(percentage > 0)) return 0;
  const usable = Math.min(percentage, MAX_VALIDATION_PERCENTAGE);
  // La misma operación que hace splitData() en lml-algorithms.
  return Math.floor(totalExamples * (usable / 100)) > 0 ? usable : 0;
};

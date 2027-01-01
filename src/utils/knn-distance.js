// Los valores que admite el hiperparámetro `distance` de KNN en lml-algorithms.
export const KNN_DISTANCES = Object.freeze({
  EUCLIDEAN: 'euclidean',
  COSINE: 'cosine'
});

/**
 * Distancia inicial de KNN para un tipo de datos.
 *
 * Con números importa lo cerca que están los valores. En textos, imágenes y
 * sonidos funciona mejor la dirección del vector: un texto largo y uno corto
 * sobre lo mismo se parecen aunque tengan distinta longitud.
 */
export const defaultDistance = (dataType) =>
  dataType === 'numerical' ? KNN_DISTANCES.EUCLIDEAN : KNN_DISTANCES.COSINE;

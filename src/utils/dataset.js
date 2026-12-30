const DATA_TYPES = ['text', 'image', 'numerical', 'audio'];

const roundNumbers = (numbersCSV) =>
  numbersCSV.split(',').map((n) => parseFloat(n).toFixed(4)).join(',');

const parseAudioExample = (example) => ({
  rawAudio: {
    data: new Float32Array(Object.values(example.rawAudio.data)),
    sampleRateHz: example.rawAudio.sampleRateHz
  },
  spectrogram: {
    data: new Float32Array(Object.values(example.spectrogram.data)),
    frameSize: example.spectrogram.frameSize
  }
});

/**
 * Interpreta el contenido de un fichero de dataset sin modificar ningún estado.
 * Lanza un error si el contenido no es válido, de modo que quien la usa pueda
 * conservar los datos que ya tenía.
 *
 * @param {string} contents - JSON con la forma `{ type, data: { clase: [ejemplos] } }`
 * @returns {{ type: string, classes: Map<string, Set>, dimension: (number|null) }}
 *          `dimension` solo se informa en datasets numéricos con ejemplos.
 */
export const parseDataset = (contents) => {
  const { type, data } = JSON.parse(contents);

  if (!DATA_TYPES.includes(type)) {
    throw new Error(`Unknown dataset type: ${type}`);
  }
  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('Dataset has no classes');
  }

  const classes = new Map();
  let dimension = null;

  for (const [label, examples] of Object.entries(data)) {
    if (!Array.isArray(examples)) {
      throw new Error(`Examples of class ${label} are not a list`);
    }
    if (examples.length === 0) continue;

    const parsed = new Set();
    for (let example of examples) {
      if (example === '') continue;
      if (type === 'audio') {
        example = parseAudioExample(example);
      } else if (typeof example !== 'string') {
        throw new Error(`Invalid example in class ${label}`);
      } else if (type === 'numerical') {
        example = roundNumbers(example);
        dimension = example.split(',').length;
      }
      parsed.add(example);
    }
    classes.set(label, parsed);
  }

  return { type, classes, dimension };
};

/**
 * Cambia el nombre de una clase del dataset. No hace nada si el nombre nuevo ya
 * pertenece a otra clase, para no perder sus ejemplos.
 *
 * @returns {boolean} `false` si el nombre nuevo ya está en uso por otra clase
 */
export const renameClass = (dataset, oldLabel, newLabel) => {
  if (oldLabel === newLabel) return true;
  if (dataset.has(newLabel)) return false;
  if (dataset.has(oldLabel)) {
    dataset.set(newLabel, dataset.get(oldLabel));
    dataset.delete(oldLabel);
  }
  return true;
};

// 10 ejemplos: la red neuronal entrena en 20 lotes, también rápido en CI.
export const smallDataset = {
  name: 'pequeno.json',
  mimeType: 'application/json',
  buffer: Buffer.from(JSON.stringify({
    type: 'numerical',
    data: {
      bajo: ['1,1', '1,2', '2,1', '2,2', '1,3'],
      alto: ['8,8', '8,9', '9,8', '9,9', '8,7']
    }
  }))
};

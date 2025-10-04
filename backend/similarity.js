import natural from 'natural';

export function cosineSimilarity(textA, textB) {
  const tokenizer = new natural.WordTokenizer();
  const tokensA = tokenizer.tokenize(textA.toLowerCase());
  const tokensB = tokenizer.tokenize(textB.toLowerCase());
  const allTokens = Array.from(new Set([...tokensA, ...tokensB]));
  const vectorA = allTokens.map(
    (token) => tokensA.filter((t) => t === token).length
  );
  const vectorB = allTokens.map(
    (token) => tokensB.filter((t) => t === token).length
  );
  const dotProduct = vectorA.reduce((sum, val, i) => sum + val * vectorB[i], 0);
  const magnitudeA = Math.sqrt(
    vectorA.reduce((sum, val) => sum + val * val, 0)
  );
  const magnitudeB = Math.sqrt(
    vectorB.reduce((sum, val) => sum + val * val, 0)
  );
  if (magnitudeA === 0 || magnitudeB === 0) return 0;
  return dotProduct / (magnitudeA * magnitudeB);
}

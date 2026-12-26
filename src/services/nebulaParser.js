// Picks the per-gram, pre-GST figure out of the response, whatever its nesting.
const leaves = (node, path = '') =>
  node && typeof node === 'object'
    ? Object.entries(node).flatMap(([k, v]) => leaves(v, `${path}.${k}`))
    : [[path.toLowerCase(), Number(node)]];

export function perGram(data, purity, min, max) {
  const found = leaves(data).find(([path, n]) =>
    (!purity || path.includes(purity)) && !/final|incl|with|total/.test(path) && n >= min && n <= max);
  if (!found) {
    console.warn('Unrecognised Nebula response', data);
    throw new Error('Rate not found in response');
  }
  return found[1];
}

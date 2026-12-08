// Funções de apoio para unir os dados dos dois níveis (usadas uma vez, na Fase 2).
export const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export const VAR = (m, d) => ({ mestrado: m, doutorado: d });

// Alinha duas listas pelos itens iguais e emparelha os trechos diferentes.
function alinha(a, b) {
  const n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = eq(a[i], b[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0, ra = [], rb = [];
  const fecha = () => { const k = Math.max(ra.length, rb.length); for (let x = 0; x < k; x++) out.push(x < ra.length && x < rb.length ? unir(ra[x], rb[x]) : VAR(x < ra.length ? ra[x] : null, x < rb.length ? rb[x] : null)); ra = []; rb = []; };
  while (i < n && j < m) {
    if (eq(a[i], b[j])) { fecha(); out.push(a[i]); i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) ra.push(a[i++]); else rb.push(b[j++]);
  }
  while (i < n) ra.push(a[i++]); while (j < m) rb.push(b[j++]); fecha();
  return out;
}

export function unir(a, b) {
  if (eq(a, b)) return a;
  if (Array.isArray(a) && Array.isArray(b)) return alinha(a, b);
  if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
    const ka = Object.keys(a), kb = Object.keys(b);
    if (eq(ka, kb)) { const o = {}; for (const k of ka) o[k] = unir(a[k], b[k]); return o; }
    const todas = [...new Set([...ka, ...kb])], o = {};
    for (const k of todas) o[k] = k in a && k in b ? unir(a[k], b[k]) : (k in a ? a[k] : b[k]);
    // chaves que existem só de um lado: guardamos a versão do outro lado como ausente
    return o;
  }
  return VAR(a, b);
}

// Resolve variantes {mestrado, doutorado} para um nível e remove itens nulos.
export const ehVar = (x) => x && typeof x === 'object' && !Array.isArray(x) && Object.keys(x).length === 2 && 'mestrado' in x && 'doutorado' in x;
export function resolve(x, nivel) {
  if (ehVar(x)) return resolve(x[nivel], nivel);
  if (Array.isArray(x)) return x.map((y) => resolve(y, nivel)).filter((y) => y !== null && y !== undefined);
  if (x && typeof x === 'object') { const o = {}; for (const k of Object.keys(x)) o[k] = resolve(x[k], nivel); return o; }
  return x;
}

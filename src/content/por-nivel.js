// Texto que muda conforme o nível: porNivel({ mestrado: "...", doutorado: "..." }).
// Use null em um nível para o item não aparecer nele.
export const porNivel = (v) => ({ mestrado: v.mestrado, doutorado: v.doutorado });
export const ehPorNivel = (x) => x && typeof x === 'object' && !Array.isArray(x) && Object.keys(x).length === 2 && 'mestrado' in x && 'doutorado' in x;

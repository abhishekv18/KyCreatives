/*
  Widths of the display face (Libre Baskerville, semibold 600) in em,
  measured in the browser. Headings use them to size themselves: every set
  line stays on one row, and the type is as large as the column allows, up to
  the usual size. The sum is computed while rendering, so the prerendered HTML
  already has the right size and nothing shifts when the page wakes up.
*/
const W = {"0":0.742,"1":0.439,"2":0.64,"3":0.63,"4":0.639,"5":0.586,"6":0.664,"7":0.512,"8":0.626,"9":0.664," ":0.273,"!":0.31,"\"":0.384,"#":0.691,"$":0.637,"%":0.699,"&":0.887,"'":0.214,"(":0.34,")":0.34,"*":0.5,"+":0.557,",":0.265,"-":0.459,".":0.262,"/":0.472,":":0.284,";":0.3,"<":0.589,"=":0.619,">":0.589,"?":0.402,"@":1.051,"A":0.797,"B":0.787,"C":0.816,"D":0.908,"E":0.752,"F":0.683,"G":0.874,"H":0.939,"I":0.425,"J":0.403,"K":0.808,"L":0.746,"M":1.128,"N":0.928,"O":0.944,"P":0.707,"Q":0.949,"R":0.806,"S":0.657,"T":0.819,"U":0.874,"V":0.798,"W":1.211,"X":0.838,"Y":0.751,"Z":0.788,"[":0.385,"\\":0.472,"]":0.385,"^":0.488,"_":0.727,"`":0.291,"a":0.568,"b":0.668,"c":0.555,"d":0.688,"e":0.581,"f":0.433,"g":0.607,"h":0.706,"i":0.355,"j":0.322,"k":0.649,"l":0.345,"m":1.096,"n":0.715,"o":0.658,"p":0.691,"q":0.667,"r":0.491,"s":0.462,"t":0.381,"u":0.697,"v":0.62,"w":0.879,"x":0.636,"y":0.644,"z":0.565,"{":0.348,"|":0.293,"}":0.348,"~":0.559,"’":0.246,"“":0.452,"”":0.447,"–":0.728,"—":1.13,"é":0.581};

const TRACKING = -0.035; // --ls-h1

/** Width of one line of display type, in em. */
export function lineEm(text) {
  let w = 0;
  for (const ch of text) w += (W[ch] ?? 0.62) + TRACKING;
  return w;
}

const MAX_LINES = 3;

/**
 * Phone line breaks. When every line already fits in `max` em, returns null
 * and the desktop lines are kept. Otherwise the whole heading is re-set in at
 * most three lines: the fewest lines that fit, as even as possible, preferring
 * breaks where the designer broke the line or after punctuation. When even
 * three lines cannot fit, the three most even lines are used and the type
 * scales down to the longest of them.
 */
export function phoneLines(lines, max = 12.4) {
  if (!lines.some((l) => lineEm(l) > max)) return null;
  const words = [];
  lines.forEach((l) => l.split(" ").forEach((w, i, a) => words.push({ w, end: i === a.length - 1 })));
  const n = words.length;
  const text = (i, j) => words.slice(i, j).map((x) => x.w).join(" ");
  const bonus = (j) => (j === n ? 0 : words[j - 1].end ? 3 : /[,.;:?]$/.test(words[j - 1].w) ? 2 : 0);

  // Every way to break the heading into one to three lines.
  const options = [];
  for (let a = 1; a <= n; a++) {
    if (a === n) options.push([a]);
    for (let b = a + 1; b <= n; b++) {
      if (b === n) options.push([a, b]);
      else options.push([a, b, n]);
    }
  }
  let best = null;
  let bestScore = Infinity;
  for (const ends of options) {
    const set = ends.map((e, k) => text(k ? ends[k - 1] : 0, e));
    if (set.length > MAX_LINES) continue;
    const widths = set.map(lineEm);
    const longest = Math.max(...widths);
    const over = Math.max(0, longest - max);
    const ragged = widths.reduce((s, w) => s + (longest - w) ** 2, 0);
    const pref = ends.reduce((s, e) => s + bonus(e), 0);
    // Overflow (type would shrink) costs most, then extra lines, then ragged
    // edges; good break points earn a little back.
    const score = over * 10000 + set.length * 1000 + ragged - pref;
    if (score < bestScore) {
      bestScore = score;
      best = set;
    }
  }
  return best;
}

/** The --fit value for a set of lines: the longest, plus a little room. */
export function fitEm(lines) {
  return +(Math.max(...lines.map(lineEm)) * 1.04 + 0.1).toFixed(2);
}

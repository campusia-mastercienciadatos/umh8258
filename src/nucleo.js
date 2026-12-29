/* ══ Núcleo de la 8258: transacciones, almacenamiento, cubo, réplicas, reparto, documentos, flujo y unión de fuentes. Lógica pura. ══ */
const RET = [30, 50];
/* orden: '1' y '2'; modo 0 sin control, 1 bloqueo, 2 comprobar al escribir */
function cruza(ord, modo, s0 = 100, X = RET) { let s = s0, can = 0, esp = 0, rein = 0, ult = ''; const T = [{pc: 0}, {pc: 0}], log = []; for (const ch of ord) { const i = +ch - 1, t = T[i]; if (t.pc > 2) continue; ult = ''; if (t.pc === 0) { if (modo === 1 && can && can !== i + 1) { esp++; log.push([i, 'espera', s]); continue; } if (modo === 1) can = i + 1; t.v = s; t.pc = 1; log.push([i, 'lee', s]); } else if (t.pc === 1) { t.n = t.v - X[i]; t.pc = 2; log.push([i, 'resta', t.n]); } else { if (modo === 2 && s !== t.v) { rein++; t.pc = 0; log.push([i, 'repite', s]); continue; } s = t.n; t.pc = 3; if (can === i + 1) can = 0; log.push([i, 'escribe', s]); } } return {s, T, log, esp, rein, fin: T.every(t => t.pc === 3)}; }
/* páginas de 8 KB leídas; celdas de 8 bytes */
const PAG = 8192;
function paginas(col, cons, n, c, k) { if (cons === 'ficha') return col ? c : 1; return col ? k * Math.ceil(n * 8 / PAG) : Math.ceil(n * c * 8 / PAG); }
/* ventas: 4 zonas × 12 meses × 3 productos */
const ZON = ['Norte', 'Sur', 'Este', 'Oeste'], PRO = ['A', 'B', 'C'];
const VENTAS = (() => { const r = prng(77), V = []; ZON.forEach((z, i) => PRO.forEach((p, j) => { for (let m = 1; m <= 12; m++) { const q = Math.ceil(m / 3), base = 40 + 12 * i + 18 * j, n = Math.round(i === 1 && j === 1 ? 118 - 24 * (q - 1) + 5 * r() : base + 5 * (m - 1) + 8 * r()); V.push({zona: z, producto: p, mes: m, trimestre: q, n, euros: n * (8 + 6 * j + i)}); } })); return V; })();
function pivota(f, c, filtro, med) { const S = VENTAS.filter(v => !filtro || v.producto === filtro), F = [...new Set(S.map(v => v[f]))], C = c && c !== f ? [...new Set(S.map(v => v[c]))] : [''], ag = D => { const n = suma(D.map(v => v.n)), e = suma(D.map(v => v.euros)); return med === 'n' ? n : med === 'euros' ? e : e / n; }; return {F, C, M: F.map(a => C.map(b => ag(S.filter(v => v[f] === a && (C[0] === '' || v[c] === b))))), tf: F.map(a => ag(S.filter(v => v[f] === a))), tc: C.map(b => ag(S.filter(v => C[0] === '' || v[c] === b))), t: ag(S)}; }
/* réplicas */
const combi = (n, k) => { if (k < 0 || k > n) return 0; let v = 1; for (let i = 1; i <= k; i++) v = v * (n - k + i) / i; return Math.round(v); };
const pViejo = (N, W, R) => combi(N - W, R) / combi(N, R);
/* reparto de claves */
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 16; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16; return h >>> 0; }
const CLAV = Array.from({length: 2000}, (_x, i) => hash('cliente' + i));
const anillo = (n, v) => { const A = []; for (let i = 0; i < n; i++) for (let j = 0; j < v; j++) A.push([hash(`nodo${i}#${j}`), i]); return A.sort((a, b) => a[0] - b[0]); };
const buscaN = (A, h) => { let a = 0, b = A.length; while (a < b) { const m = (a + b) >> 1; if (A[m][0] < h) a = m + 1; else b = m; } return A[a % A.length][1]; };
function reparte(met, n, v) { if (met === 'mod') return CLAV.map(h => h % n); const A = anillo(n, v); return CLAV.map(h => buscaN(A, h)); }
const cargas = (R, n) => { const C = Array(n).fill(0); R.forEach(i => C[i]++); return C; };
const mudan = (met, n, v) => { const a = reparte(met, n, v), b = reparte(met, n + 1, v); return a.filter((x, i) => x !== b[i]).length / a.length; };
/* documentos: accesos por segundo */
const cDoc = (L0, U, m) => ({anida: L0 + U * m, separa: 2 * L0 + U});
/* flujo de un sensor: 600 lecturas; el cambio empieza en la 300 */
function flujo(tipo, sem) { const r = prng(sem * 97 + 5); return Array.from({length: 600}, (_x, t) => 20 + 2 * normal(r) + (tipo === 'brusco' ? (t >= 300 ? 3 : 0) : tipo === 'gradual' ? 3 * clamp((t - 300) / 200, 0, 1) : 0)); }
/* media de las últimas w frente a la media de las primeras 100 */
function detecta(D, w, h) { const ref = media(D.slice(0, 100)), M = []; let s = suma(D.slice(100, 100 + w)), al = -1; for (let t = 100 + w - 1; t < D.length; t++) { if (t > 100 + w - 1) s += D[t] - D[t - w]; M.push([t, s / w]); if (al < 0 && Math.abs(s / w - ref) > h) al = t; } return {ref, M, al}; }
/* datos abiertos: dos fuentes inventadas de ocho municipios */
const FA = [['03011', 'Alcorza', 12400], ['03027', 'Benimar', 8200], ['03104', 'Cañada Honda', 3100], ['12008', 'Vilanova', 15800], ['12035', 'Güelda', 2700], ['46002', 'Llanera', 21500], ['46019', 'Peñalta', 6400], ['46077', 'Torre Ágora', 9900]];
const FB = [['3011', 'ALCORZA', '1.240,5'], ['3027', 'BENIMAR', '615,0'], ['3104', 'CANADA HONDA', '279,0'], ['12008', 'VILLANUEVA', '1.422,0'], ['12035', 'GUELDA', '216,0'], ['46002', 'LLANERA', '1.000,0'], ['46002', 'LLANERA', '935,0'], ['46019', 'PENALTA', '512,0'], ['46077', 'TORRE AGORA', '891,0']];
const sinAc = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
const num0 = (s, coma) => coma ? Number(s.replace(/\./g, '').replace(',', '.')) : Number(s);
function junta(o) { const B = FB.map(b => [o.cero ? b[0].padStart(5, '0') : b[0], o.acento ? sinAc(b[1]) : b[1], num0(b[2], o.coma)]), k = o.clave === 'cod' ? 0 : 1, F = []; let sin = 0; FA.forEach(a => { const ka = k && o.acento ? sinAc(a[1]) : a[k], m = B.filter(b => b[k] === ka); if (!m.length) { sin++; F.push([...a, null]); } else if (o.suma) F.push([...a, suma(m.map(b => b[2]))]); else m.forEach(b => F.push([...a, b[2]])); }); const ok = F.filter(f => f[3] !== null); return {F, casan: FA.length - sin, filas: F.length, total: suma(ok.map(f => f[3])), pob: suma(ok.map(f => f[2]))}; }
const RESID = 7110.5;

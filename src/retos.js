/* ══ Generadores de retos de la 8258. ══ */
const PLANTILLAS = {acid: ['saldo', 'letra', 'cola', 'base'], filas: ['tamano', 'veces', 'caben', 'oltp'], cubo: ['media', 'celdas', 'opera', 'hecho'], quorum: ['minimo', 'viejo', 'caidas', 'dichos'], reparto: ['modulo', 'mueve', 'cambia', 'clave'], docu: ['coste', 'tope', 'familia', 'decide'], deriva: ['ventana', 'tarda', 'tipo', 'fuente'], abiertos: ['paginas', 'cruce', 'acceso', 'numero']};
const TEMA_PL = {acid: _tm('A1', PLANTILLAS.acid), filas: _tm('A2', PLANTILLAS.filas), cubo: _tm('B1', PLANTILLAS.cubo), quorum: _tm('C1', PLANTILLAS.quorum), reparto: _tm('C2', PLANTILLAS.reparto), docu: _tm('C3', PLANTILLAS.docu), deriva: _tm('D1', PLANTILLAS.deriva), abiertos: _tm('D2', PLANTILLAS.abiertos)};
const ABC = 'ABCDEFGH';
const vfDe = (r, L) => { const k = entre(r, 0, L.length - 1), [q, b, z] = L[k]; return {tipo: 'vf', ok: !!b, a: [q], solA: [z], data: {k, z: r()}}; };
const omDe = (r, L) => { const k = entre(r, 0, L.length - 1), [q, b, ...m] = L[k]; return {tipo: 'om', ...om(r, b, m), a: [q], solA: [b], data: {k, z: r()}}; };
const numr = (v, tol, a, solA, data) => ({tipo: 'num', ok: v, tolAbs: tol, a, solA, numeros: [v], data});
const GEN = {
  acid: {
    pre: r => { const s = entre(r, 20, 60, 10) * 10, x = entre(r, 2, 6) * 10, y = x + entre(r, 1, 4) * 10; return {tipo: 'om', ...om(r, cad`${s - y} €`, [cad`${s - x - y} €`, cad`${s} €`, cad`${s + y} €`]), a: [s, x, y], solA: [s, y, s - y, x], clave: [cad`${s - y}`], data: {s, x, y}}; },
    saldo: r => { const s = entre(r, 20, 90) * 10, x = entre(r, 1, 9) * 10, y = entre(r, 10, 19) * 10, u = entre(r, 1, 2), z = u === 1 ? x : y; return numr(s - z, 0.01, [s, x, y, u], [s, z, s - z], {s, x, y, u}); },
    letra: r => omDe(r, LABS.acid.op.letras),
    cola: r => { const n = entre(r, 5, 80), t = entre(r, 2, 40); return numr(n * t, 0.01, [n, t], [n, t, n * t], {n, t}); },
    base: r => vfDe(r, LABS.acid.op.base)
  },
  filas: {
    pre: r => { const c = entre(r, 20, 80, 5), O = LABS.filas.op; return {tipo: 'om', ...om(r, cad`${O.unas} ${c} ${O.vm}`, [O.igual, O.doble, O.alreves]), a: [c], solA: [c], clave: [cad`${c}`], data: {c}}; },
    tamano: r => { const n = entre(r, 1, 50), c = entre(r, 5, 60); return numr(8 * n * c, 0.01, [n, c], [n, c, 8 * n * c], {n, c}); },
    veces: r => { const k = entre(r, 1, 5), c = k * entre(r, 3, 20); return numr(c / k, 0.01, [c, k], [c, k, c / k], {c, k}); },
    caben: r => { const b = entre(r, 40, 900, 4), v = Math.floor(8192 / b); return numr(v, 0.01, [b], [b, num2(R2(8192 / b)), v], {b}); },
    oltp: r => vfDe(r, LABS.filas.op.casos)
  },
  cubo: {
    pre: r => { const O = LABS.cubo.op, n = entre(r, 5, 20), m = n * entre(r, 8, 20); return {tipo: 'om', ...om(r, O.cerca4, [O.siete, O.diez, O.once]), a: [n, m], solA: [n, m], clave: [O.cerca4], data: {n, m}}; },
    media: r => { const n1 = entre(r, 1, 9) * 10, n2 = entre(r, 1, 9) * 10, a = entre(r, 5, 40), b = entre(r, 5, 40), v = (n1 * a + n2 * b) / (n1 + n2); if (a === b || n1 === n2) return GEN.cubo.media(r); return numr(v, 0.06, [n1, a, n2, b], [n1, a, n2, b, num2(R2(v))], {n1, n2, a, b}); },
    celdas: r => { const a = entre(r, 3, 12), b = entre(r, 2, 9), c = entre(r, 2, 8), v = (a + 1) * (b + 1) * (c + 1); return numr(v, 0.01, [a, b, c], [a + 1, b + 1, c + 1, v], {a, b, c}); },
    opera: r => omDe(r, LABS.cubo.op.ops),
    hecho: r => vfDe(r, LABS.cubo.op.hechos)
  },
  quorum: {
    pre: r => { const O = LABS.quorum.op, N = entre(r, 3, 7); return {tipo: 'om', ...om(r, O.viejo, [O.nunca, O.error, O.borra]), a: [N], solA: [N], clave: [O.viejo], data: {N, z: r()}}; },
    minimo: r => { const N = entre(r, 3, 15), W = entre(r, 1, N); return numr(N - W + 1, 0.01, [N, W], [N, W, N - W + 1], {N, W}); },
    viejo: r => { const N = entre(r, 3, 8), W = entre(r, 1, N - 1), R = entre(r, 1, N - W), v = 100 * pViejo(N, W, R); return numr(v, 0.6, [N, W, R], [N - W, R, combi(N - W, R), N, combi(N, R), fx(v, 1)], {N, W, R}); },
    caidas: r => { const N = entre(r, 3, 15), W = entre(r, 1, N), R = entre(r, 1, N), v = N - Math.max(W, R); return numr(v, 0.01, [N, W, R], [N, Math.max(W, R), v], {N, W, R}); },
    dichos: r => vfDe(r, LABS.quorum.op.dichos)
  },
  reparto: {
    pre: r => { const n = entre(r, 4, 9), v = 100 * n / (n + 1); return {tipo: 'om', ...om(r, cad`${fx(v, 0)} %`, [cad`${fx(100 / (n + 1), 0)} %`, cad`50 %`, cad`0 %`]), a: [n, n + 1], solA: [n, n + 1, fx(v, 0)], clave: [cad`${fx(v, 0)}`], data: {n}}; },
    modulo: r => { const n = entre(r, 3, 12), h = entre(r, 100, 999); return numr(h % n, 0.01, [h, n], [h, n, Math.floor(h / n), h % n], {n, h}); },
    mueve: r => { const n = entre(r, 3, 24); return numr(100 / (n + 1), 0.6, [n], [n + 1, fx(100 / (n + 1), 1)], {n}); },
    cambia: r => { const n = entre(r, 2, 6), q = r() < 0.5, h = q ? n * (n + 1) * entre(r, 1, 6) + entre(r, 0, n - 1) : entre(r, 50, 300), v = h % n !== h % (n + 1); return {tipo: 'vf', ok: v, a: [h, n, n + 1], solA: [h, n, h % n, n + 1, h % (n + 1)], data: {n, h}}; },
    clave: r => omDe(r, LABS.reparto.op.claves)
  },
  docu: {
    pre: r => { const O = LABS.docu.op, n = entre(r, 10, 60, 10); return {tipo: 'om', ...om(r, O.anidar, [O.separar, O.fuera, O.dosveces]), a: [n], solA: [n], clave: [O.anidar], data: {n}}; },
    coste: r => { const l = entre(r, 1, 50) * 10, u = entre(r, 1, 20), m = entre(r, 2, 60), k = entre(r, 0, 1), c = cDoc(l, u, m), v = k ? c.separa : c.anida; return {...numr(v, 0.01, [l, u, m, LABS.docu.op.dis[k]], [k ? cad`2 · ${l} + ${u}` : cad`${l} + ${u} · ${m}`, v], {l, u, m, k})}; },
    tope: r => { const k = entre(r, 2, 80), v = Math.floor(16 * 1024 / k); return numr(v, 0.01, [k], [k, num2(R2(16384 / k)), v], {k}); },
    familia: r => omDe(r, LABS.docu.op.familias),
    decide: r => vfDe(r, LABS.docu.op.casos)
  },
  deriva: {
    pre: r => { const O = LABS.deriva.op, w = entre(r, 100, 200, 10); return {tipo: 'om', ...om(r, O.corta, [O.larga, O.igual, O.ninguna]), a: [w], solA: [w], clave: [O.corta], data: {w}}; },
    ventana: r => { const D = Array.from({length: 7}, () => entre(r, 10, 40)), w = entre(r, 3, 5), S = D.slice(-w); return numr(media(S), 0.01, [D.join('; '), w], [S.join(' + '), w, num2(R2(media(S)))], {D, w}); },
    tarda: r => { const w = entre(r, 10, 100, 5), d = entre(r, 2, 10), h = entre(r, 1, 2 * d - 1) / 2, v = Math.ceil(w * h / d - 1e-9); return numr(v, 0.01, [w, d, num2(h)], [num2(h), w, d, num2(R2(w * h / d)), v], {w, d, h}); },
    tipo: r => omDe(r, LABS.deriva.op.tipos),
    fuente: r => vfDe(r, LABS.deriva.op.fuentes)
  },
  abiertos: {
    pre: r => { const O = LABS.abiertos.op, n = entre(r, 40, 300, 10); return {tipo: 'om', ...om(r, O.cero, [O.todos, O.duplica, O.lento]), a: [n], solA: [n], clave: [O.cero], data: {n}}; },
    paginas: r => { const n = entre(r, 1000, 99999), p = elige(r, [50, 100, 200, 500, 1000]), v = Math.ceil(n / p); return numr(v, 0.01, [n, p], [n, p, num2(R2(n / p)), v], {n, p}); },
    cruce: r => { const P = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'D1', 'D2'], X = eligeN(r, P, 5), Y = mezcla([...eligeN(r, P, 4), elige(r, P)], r), iz = entre(r, 0, 1), M = X.map(x => Y.filter(y => y === x).length), v = suma(M.map(m => iz ? Math.max(1, m) : m)); return numr(v, 0.01, [X.join(', '), Y.join(', '), iz ? 'LEFT JOIN' : 'INNER JOIN'], [X.map((x, i) => `${x}: ${iz ? Math.max(1, M[i]) : M[i]}`).join('; '), v], {X, Y, iz}); },
    acceso: r => omDe(r, LABS.abiertos.op.accesos),
    numero: r => { const e = entre(r, 1, 9), m = entre(r, 100, 999), d = entre(r, 1, 9), v = e * 1000 + m + d / 10; return numr(v, 0.001, [`${e}.${m},${d}`], [`${e}.${m},${d}`, `${e}${m}.${d}`], {e, m, d}); }
  }
};

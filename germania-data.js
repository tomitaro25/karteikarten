/* Tema „Germania”: ilustratii desenate pentru aplicatie (fara fisiere sau drepturi externe)
   si „Știai că…”, cu sursa la fiecare fapt. Clasele de culoare sunt in index.html (.scena). */
const SCENES = (() => {
  const G = 148; // linia solului
  const r = (c, x, y, w, h, e = '') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${e}/>`;
  const p = (c, d) => `<path class="${c}" d="${d}"/>`;
  const o = (c, x, y, q, e = '') => `<circle class="${c}" cx="${x}" cy="${y}" r="${q}"${e}/>`;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const ground = (c = 'g') => r(c, -900, G, 2200, 60);
  const sun = (x, y, q = 17) => o('s', x, y, q);
  const cloud = (x, y, k = 1) => `<g class="c" transform="translate(${x} ${y}) scale(${k})"><rect x="0" y="8" width="54" height="9" rx="4.5"/><rect x="12" y="1" width="28" height="12" rx="6"/></g>`;
  const tree = (x, h = 26, q = 10) => r('t', x - 1.2, G - h + q, 2.4, h - q) + o('p', x, G - h + q, q);
  const fir = (x, y, h) => p('p', `M${x} ${y - h}L${x + h * .28} ${y}H${x - h * .28}Z`);
  const win = (x, y, w, h) => r('w', x, y, w, h, ` rx="${Math.min(w, h) * .2}"`);
  const arch = (c, x, y, w, h) => p(c, `M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z`);
  const ogive = (c, x, y, w, h) => p(c, `M${x} ${y + h}V${y + w * .8}Q${x} ${y + w * .3} ${x + w / 2} ${y}Q${x + w} ${y + w * .3} ${x + w} ${y + w * .8}V${y + h}Z`);

  const horse = (x, y) => `<path class="q" transform="translate(${x} ${y})" d="M0 14 1.5 7.500Q1 4 5 4.200L10 4 12.5 0 16.5 2.8 15.5 4.6 13 4.4 12 8 14 14H12.400L10.2 9 5 9 3 14Z"/>`;
  const tor = sun(318, 44) + cloud(40, 30) + cloud(262, 20, .7) + p('f', `M-900 ${G}V128H20L30 118H78V128H120V122H300V126H336V116H384V128H1300V${G}Z`)
    + rep(2, k => { const x = k ? 300 : 56; return r('b', x, 116, 44, 32) + rep(4, i => r('a', x + 3 + i * 11, 118, 5, 30)) + r('a', x - 3, 111, 50, 6) + p('a', `M${x - 3} 111L${x + 22} 101L${x + 47} 111Z`); })
    + r('k', 110, 92, 180, 56) + rep(6, i => r('a', 106 + i * 34.6, 90, 15, 58) + r('b', 116 + i * 34.6, 90, 5, 58) + r('a', 104 + i * 34.6, 144, 19, 4) + r('a', 104 + i * 34.6, 88, 19, 4))
    + r('a', 100, 78, 200, 11) + r('b', 100, 86, 200, 3) + r('a', 116, 64, 168, 14) + rep(9, i => r('b', 124 + i * 17.6, 68, 11, 7)) + r('a', 158, 57, 84, 7)
    + rep(4, i => horse(181 + i * 9, 43 - (i % 2))) + p('q', 'M166 57V48H182V57Z') + o('q', 170, 56, 3.4) + o('q', 180, 56, 3.4) + p('q', 'M170 49L172 34 174 30 176 34 178 49Z') + o('q', 174, 28, 2.6) + p('q', 'M172 36L162 28 165 41ZM176 36L185 29 182 41Z') + r('q', 185, 20, 1.3, 30) + o('q', 185.6, 19, 2.4)
    + ground() + tree(22) + tree(4, 34, 13) + tree(382, 30, 12) + tree(404, 24) + rep(2, i => r('t', 92 + i * 216, 122, 1.6, 26) + o('w', 92.8 + i * 216, 120, 2.6));

  const spire = (x) => r('a', x, 74, 36, 74) + r('b', x + 24, 74, 12, 74) + p('a', `M${x + 3} 76L${x + 18} 8L${x + 33} 76Z`) + p('b', `M${x + 18} 8L${x + 33} 76H${x + 22}Z`)
    + rep(4, i => p(i > 1 ? 'b' : 'a', `M${x - 1 + i * 10.4} 80L${x + 2 + i * 10.4} 52L${x + 5.6 + i * 10.4} 80Z`)) + rep(4, i => r('k', x + 13 - i, 34 + i * 10, 10 + i * 2 - 4, 1.4))
    + rep(2, i => ogive('w', x + 6 + i * 14, 84, 9, 22)) + rep(2, i => ogive('w', x + 6 + i * 14, 113, 9, 26)) + r('k', x, 109, 36, 1.6) + r('q', x + 17.3, 2, 1.4, 8) + r('q', x + 15, 4, 6, 1.3);
  const dom = sun(70, 50) + cloud(296, 26) + cloud(18, 22, .7) + p('f', `M-900 ${G}V126H40V118H66V130H110V112H142V${G}ZM252 ${G}V120H276V130H1300V${G}Z`)
    + p('b', `M108 ${G}V106L124 92H160V${G}Z`) + rep(3, i => ogive('w', 116 + i * 11, 112, 6, 24))
    + p('a', `M176 ${G}V92L195 66 214 92V${G}Z`) + o('w', 195, 100, 8) + o('k', 195, 100, 2) + ogive('k', 186, 116, 18, 32) + spire(142) + spire(212)
    + r('l', -900, G - 2, 2200, 62) + r('g', -900, G - 2, 1172, 5)
    + rep(4, i => p('v', `M${268 + i * 62} 143Q${299 + i * 62} 88 ${330 + i * 62} 143`) + rep(5, j => r('q', 277 + i * 62 + j * 10.6, [130, 121, 117, 121, 130][j], 1.2, 143 - [130, 121, 117, 121, 130][j])))
    + r('q', 262, 141, 1000, 4) + rep(4, i => r('b', 326 + i * 62, 145, 7, 12)) + rep(5, i => r('h', 20 + i * 86, 160 + (i % 2) * 7, 34, 1.6));

  const cone = (x, y, w, h) => p('r', `M${x} ${y}L${x + w / 2} ${y - h}L${x + w} ${y}Z`) + p('d', `M${x + w / 2} ${y - h}L${x + w} ${y}H${x + w * .62}Z`);
  const tower = (x, y, w, h, ch) => r('a', x, y, w, h) + r('b', x + w * .66, y, w * .34, h) + r('b', x - 1, y, w + 2, 2.4) + cone(x - 2, y, w + 4, ch);
  const schloss = sun(66, 40) + cloud(20, 60, .8) + cloud(300, 18) + p('f', `M-900 ${G}L-300 90-200 120-100 70 0 118 60 76 104 104 160 54 226 108 296 62 350 96 400 58 520 120 700 70 1300 130V${G}Z`)
    + p('n', 'M160 54L144 72 152 70 158 77 166 70 172 78 178 69ZM296 62L282 75 290 74 297 80 304 73 313 73ZM60 76L50 86 58 85 64 90 70 83ZM400 58L386 74 396 72 404 80 414 70Z')
    + p('p', `M-900 ${G}V140H40Q84 140 112 124L150 112H268Q300 118 324 134T400 140H1300V${G}Z`)
    + r('r', 120, 92, 24, 24) + p('d', 'M118 92L132 80 146 92Z') + tower(114, 88, 9, 28, 14) + tower(141, 88, 9, 28, 14) + arch('k', 128, 102, 9, 14)
    + r('a', 150, 88, 44, 28) + r('b', 150, 88, 44, 3) + rep(5, i => win(154 + i * 8, 96, 4, 8))
    + tower(188, 44, 13, 72, 26) + win(192, 54, 4, 7) + win(192, 70, 4, 7) + r('b', 185, 60, 19, 3)
    + r('a', 200, 66, 54, 50) + r('b', 240, 66, 14, 50) + p('d', 'M198 66L206 46H248L256 66Z') + p('a', 'M236 66L247 42 258 66V116H236Z') + p('b', 'M247 42L258 66V116H250Z')
    + rep(3, j => rep(4, i => win(205 + i * 8, 72 + j * 13, 4, 8))) + rep(3, j => win(241, 68 + j * 14, 5, 8)) + tower(255, 60, 9, 56, 22) + tower(230, 40, 7, 26, 18)
    + ground('p') + rep(16, i => fir(74 + i * 17 + (i % 3) * 4, 134 + (i % 4) * 4 - (i > 3 && i < 12 ? 8 : 0), 20 + (i % 3) * 7)) + rep(9, i => fir(-60 + i * 14, 150, 26 + (i % 3) * 8)) + rep(9, i => fir(352 + i * 15, 150, 24 + (i % 3) * 9));

  const turm = sun(300, 46) + cloud(52, 34) + cloud(300, 70, .7) + p('f', `M-900 ${G}V120H10V108H44V122H92V100H116V122H168V114H232V104H262V122H300V96H326V120H1300V${G}Z`)
    + p('a', `M194 ${G}L197.5 58H202.500L206 ${G}Z`) + p('b', `M201 58H202.500L206 ${G}H201.500Z`) + p('a', `M182 ${G}Q194 142 196 122H204Q206 142 218 ${G}Z`)
    + r('q', 199, 18, 2, 24) + r('r', 198.4, 8, 3.2, 7) + r('n', 198.4, 15, 3.2, 5) + r('r', 198.4, 20, 3.2, 5) + r('n', 198.4, 25, 3.2, 5) + r('r', 198.4, 30, 3.2, 5) + r('q', 196.5, 36, 7, 6)
    + o('m', 200, 54, 13) + p('f', 'M200 41A13 13 0 0 1 200 67A20 20 0 0 0 200 41Z') + r('w', 187.4, 52, 25.2, 2.6) + r('w', 188.4, 57, 23.2, 2) + o('n', 194, 48, 2.6)
    + r('a', 52, 112, 84, 36) + rep(3, i => { const x = [56, 82, 118][i], w = [14, 24, 14][i], q = w / 2; return r('a', x, 100, w, 48) + p('u', `M${x} 100A${q} ${q + 3} 0 0 1 ${x + w} 100Z`) + r('q', x + q - .7, 100 - q - 11, 1.4, 9); }) + rep(7, i => arch('w', 58 + i * 11, 120, 5, 16))
    + r('r', 262, 116, 76, 32) + r('r', 290, 82, 18, 66) + r('d', 302, 82, 6, 66) + r('d', 288, 80, 22, 4) + o('n', 298, 94, 5) + r('q', 297.5, 90, 1, 4.5) + r('q', 298, 72, 1.3, 9) + rep(8, i => arch('w', 266 + i * 9.2, 124, 4.5, 13)) + ground() + tree(28) + tree(160, 20, 8) + tree(238, 22, 9) + tree(360, 32, 12) + tree(384) + r('n', 142, 141, 40, 6, ' rx="2"') + r('r', 142, 144, 40, 2) + rep(5, i => r('k', 145 + i * 7.5, 142, 5, 2));

  const house = (x, w, y, c, gable) => r(c, x, y, w, G - y + 4) + (gable ? p(c, `M${x} ${y}V${y - 8}H${x + w * .16}V${y - 17}H${x + w * .33}V${y - 25}H${x + w * .67}V${y - 17}H${x + w * .84}V${y - 8}H${x + w}V${y}Z`) : p('u', `M${x - 1} ${y}L${x + 7} ${y - 16}H${x + w - 7}L${x + w + 1} ${y}Z`))
    + rep(Math.floor((G - y) / 15), j => rep(Math.floor(w / 11), i => arch('w', x + 4 + i * 11, y + 5 + j * 15, 5, 9))) + r('d', x, y - 1, w, 2.4);
  const speicher = sun(200, 50, 15) + cloud(174, 20, .9) + p('f', `M170 ${G}V112H186V104H198L201 60 204 104H214V116H236V${G}Z`)
    + house(-160, 70, 88, 'r') + house(-92, 58, 80, 'd', 1) + house(-34, 62, 90, 'r') + house(28, 50, 72, 'd', 1) + house(78, 58, 84, 'r') + house(136, 36, 92, 'd', 1) + house(232, 38, 94, 'r', 1) + house(270, 60, 82, 'd') + house(330, 52, 72, 'r', 1) + house(382, 64, 88, 'd') + house(446, 56, 80, 'r', 1) + house(502, 70, 90, 'd')
    + r('l', -900, G, 2200, 60) + p('v', 'M168 146Q202 112 236 146') + r('q', 158, 142, 88, 4) + rep(5, i => r('q', 177 + i * 12, [134, 131, 130, 131, 134][i], 1.2, 10))
    + p('q', 'M84 160H138L130 170H92Z') + r('n', 98, 151, 22, 9) + rep(3, i => r('k', 100 + i * 7, 153, 4, 4)) + rep(7, i => r('h', -30 + i * 72, 158 + (i % 3) * 6, 26, 1.6));

  const round = (x) => r('r', x, 78, 54, 70) + r('d', x + 38, 78, 16, 70) + p('m', `M${x - 4} 78L${x + 27} 14L${x + 58} 78Z`) + p('k', `M${x + 27} 14L${x + 58} 78H${x + 37}Z`) + r('q', x + 26.4, 6, 1.3, 10)
    + rep(3, j => r('d', x, 90 + j * 18, 54, 2.4)) + rep(3, j => rep(4, i => arch('w', x + 6 + i * 12, 79 + j * 18 + (j ? 3 : 1), 5, 9)));
  const holsten = sun(322, 42) + cloud(26, 34) + cloud(290, 74, .7) + p('f', `M-900 ${G}V128H20L26 118H60V128H84V${G}ZM318 ${G}V122H330L336 62 342 122H362L368 72 374 122H1300V${G}Z`)
    + r('r', 164, 72, 72, 76) + p('r', 'M164 72V56H174V46H184V36H193V28H207V36H216V46H226V56H236V72Z') + rep(3, i => arch('w', 178 + i * 17, 54, 8, 14)) + rep(5, i => arch('w', 170 + i * 13, 80, 6, 12)) + r('d', 164, 74, 72, 2.4) + r('d', 164, 97, 72, 2.4)
    + r('n', 176, 101, 48, 5) + arch('k', 184, 110, 32, 38) + round(112) + round(234) + ground() + p('n', `M188 ${G}H212L240 208H160Z`) + tree(70, 30, 12) + tree(48, 22) + tree(334, 28, 11) + tree(360, 34, 13);

  const meer = sun(210, 62, 20) + cloud(90, 28) + cloud(300, 30, .8) + r('l', -900, 112, 2200, 60) + rep(8, i => r('h', -40 + i * 62, 118 + (i % 3) * 7, 30, 1.6)) + p('n', 'M176 112L178 88 192 112ZM174 112V94L164 112Z') + p('q', 'M160 113H196L190 119H166Z')
    + p('v', 'M130 52Q135 47 139 52Q143 47 148 52M152 66Q156 62 159 66Q162 62 166 66M246 42Q250 38 253 42Q256 38 260 42') + p('g', 'M-900 170V136H20Q70 116 116 132T220 142T330 128T460 136H1300V210H-900Z')
    + p('n', 'M66 128L71 50H89L94 128Z') + p('r', 'M70 66L71 50H89L90 66ZM68 96L69 82H91L92 96ZM66 128L67.2 110H92.800L94 128Z') + p('b', 'M84 50H89L94 128H88Z') + r('q', 67, 47, 26, 3.4) + r('w', 73, 36, 14, 11) + rep(3, i => r('q', 73 + i * 6.4, 36, 1.3, 11)) + p('r', 'M70 36L80 26 90 36Z') + arch('k', 77, 116, 7, 12) + r('n', 96, 114, 30, 15) + p('r', 'M93 114L101 104H122L129 114Z') + win(102, 118, 6, 6) + win(114, 118, 6, 6)
    + rep(2, k => { const x = [256, 316][k], y = [106, 112][k]; return `<g transform="translate(${x} ${y})"><path class="${k ? 'x' : 'r'}" d="M0 34V10Q0 0 10 0H34Q42 0 42 8V34Z"/><path class="n" d="M8 0H14V24H8ZM20 0H26V24H20ZM32 0H37Q38 0 38 2V24H32Z"/><path class="e" d="M-3 22H45V38H-3Z"/><path class="d" d="M-3 29H45V31H-3Z"/></g>`; })
    + p('v', 'M20 138Q16 126 10 122M20 138Q21 124 24 118M20 138Q26 128 33 126M392 136Q388 124 382 120M392 136Q393 122 397 116M392 136Q398 126 405 124');

  const timber = (x, w, y, c, h2 = 30) => r(c, x, y, w, G - y) + p('r', `M${x - 5} ${y}L${x + w / 2} ${y - h2}L${x + w + 5} ${y}Z`) + p(c, `M${x + 5} ${y}L${x + w / 2} ${y - h2 + 8}L${x + w - 5} ${y}Z`)
    + `<path class="z" d="M${x + 5} ${y}L${x + w / 2} ${y - h2 + 8}L${x + w - 5} ${y}M${x + w / 2} ${y - h2 + 8}V${y}M${x + w * .3} ${y - h2 * .32}H${x + w * .7}M${x + 1} ${y}H${x + w - 1}V${G - 1}H${x + 1}ZM${x + 1} ${y + 25}H${x + w - 1}M${x + w / 3} ${y}V${y + 25}M${x + w * 2 / 3} ${y}V${y + 25}M${x + 1} ${y + 25}L${x + w / 3} ${y}M${x + w - 1} ${y + 25}L${x + w * 2 / 3} ${y}"/>`
    + win(x + w / 2 - 4.5, y + 7, 9, 11) + win(x + 5, y + 31, 9, 11) + r('d', x + w / 2 - 1, y + 31, 11, G - y - 31) + (w > 42 ? win(x + w - 13, y + 31, 9, 11) : '') + r('p', x + 4, y + 43, 11, 3);
  const fachwerk = sun(352, 40) + cloud(24, 24) + cloud(270, 26, .7) + p('f', `M-900 ${G}V110Q-300 70 -60 112Q60 60 200 104Q330 58 470 110Q800 70 1300 116V${G}Z`)
    + r('a', 186, 62, 24, 86) + r('b', 202, 62, 8, 86) + p('d', 'M183 62L198 14 213 62Z') + o('n', 198, 76, 6) + r('q', 197.5, 72, 1, 4.5) + r('q', 198, 76, 3.4, 1) + ogive('w', 194, 90, 8, 16) + r('q', 197.4, 4, 1.3, 11) + r('q', 194.6, 7, 7, 1.3)
    + timber(-92, 46, 96, 'n') + timber(-40, 44, 88, 'y') + timber(10, 48, 94, 'n') + timber(64, 44, 84, 'e') + timber(114, 50, 92, 'n', 34) + timber(222, 48, 90, 'y', 32) + timber(276, 44, 96, 'n') + timber(326, 50, 86, 'e', 34) + timber(382, 46, 94, 'n') + timber(434, 46, 88, 'y') + ground('e')
    + r('b', 182, 140, 34, 10, ' rx="2"') + r('b', 197, 126, 4, 16) + o('b', 199, 125, 4) + tree(174, 22, 9) + tree(220, 20, 8);
  return { tor, dom, schloss, turm, speicher, holsten, meer, fachwerk };
})();
const SCENE_NAMES = { tor: 'Brandenburger Tor, Berlin', dom: 'Kölner Dom', schloss: 'Schloss Neuschwanstein', turm: 'Fernsehturm, Berlin', speicher: 'Speicherstadt, Hamburg', holsten: 'Holstentor, Lübeck', meer: 'Strandkörbe la mare', fachwerk: 'Fachwerkhäuser, case cu grinzi' };

/* [id, scena, text in romana, cuvantul german, traducerea, sursa]. Ordinea alterneaza scenele. */
const FACTS = [
  ['dom-durata', 'dom', 'Domul din Köln a fost gata după 632 de ani: s-a început în 1248 și s-a terminat în 1880. Secole întregi nu s-a lucrat deloc la el.', 'der Dom', 'catedrala, domul', 'https://www.planet-wissen.de/kultur/nordrhein_westfalen/koelner_dom/koelner-dom-rekorde-100.html'],
  ['tor-quadriga', 'tor', 'În 1806 Napoleon a luat la Paris carul cu patru cai de pe Poarta Brandenburg. S-a întors la Berlin în 1814.', 'das Tor', 'poarta', 'https://www.berlin.de/en/attractions-and-sights/3560266-3109842-brandenburg-gate.en.html'],
  ['speicher-poduri', 'speicher', 'Hamburgul are în jur de 2.500 de poduri, mai multe decât Veneția, Amsterdam și Londra la un loc.', 'die Brücke', 'podul', 'https://www.hamburg-tourism.de/magazin/haettet-ihr-es-gewusst-kuriose-und-skurrile-fakten-ueber-hamburg/'],
  ['cuvant-lung', 'fachwerk', 'O lege din nordul Germaniei avea în nume un cuvânt de 63 de litere: Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz. Era despre etichetarea cărnii de vită și a fost abrogată în 2013.', 'das Gesetz', 'legea', 'https://theworld.org/stories/2016/07/30/germany-drops-its-longest-word'],
  ['schloss-deschis', 'schloss', 'Regele Ludwig al II-lea a construit Neuschwanstein ca să stea retras. La câteva săptămâni după moartea lui, în 1886, castelul era deja deschis vizitatorilor.', 'das Schloss', 'castelul (dar și lacătul)', 'https://www.neuschwanstein.de/englisch/palace/history.htm'],
  ['strandkorb', 'meer', 'Se povestește că primul fotoliu de plajă din nuiele a fost făcut în 1882, la Rostock, pentru o doamnă cu reumatism care voia să stea la mare.', 'der Strandkorb', 'fotoliul de plajă (cuvânt cu cuvânt: coșul de plajă)', 'https://dpma.de/english/our_office/publications/background/strandkorb/index.html'],
  ['turm-inaltime', 'turm', 'Turnul de televiziune din Berlin are 368 de metri și este cea mai înaltă construcție din Germania. S-a deschis în octombrie 1969.', 'der Fernsehturm', 'turnul de televiziune', 'https://www.visitberlin.de/de/berliner-fernsehturm'],
  ['holstentor-bancnota', 'holsten', 'Poarta Holstentor din Lübeck, construită între 1464 și 1478, a apărut zeci de ani pe bancnota de 50 de mărci.', 'der Geldschein', 'bancnota', 'https://en.wikipedia.org/wiki/Holstentor'],
  ['paine', 'fachwerk', 'În Germania există peste 3.000 de feluri de pâine. Cultura pâinii este trecută, din 2014, în inventarul național al patrimoniului imaterial.', 'das Brot', 'pâinea', 'https://www.deutschland.de/de/topic/leben/deutsches-brot-und-brotkultur'],
  ['zid', 'tor', 'Zidul Berlinului a despărțit orașul 28 de ani: din 13 august 1961 până în 9 noiembrie 1989.', 'die Mauer', 'zidul', 'https://www.bpb.de/themen/deutsche-einheit/deutsche-teilung-deutsche-einheit/43695/geschichte-der-mauer/'],
  ['advent', 'speicher', 'Coronița de Advent vine din Hamburg. În 1839, Johann Hinrich Wichern a pus lumânări pe o roată de căruță, pentru copiii pe care îi îngrijea.', 'der Adventskranz', 'coronița de Advent', 'https://www.hamburg-tourism.de/magazin/der-adventskranz-vier-kerzen-erobern-die-welt/'],
  ['kindergarten', 'fachwerk', 'Cuvântul Kindergarten, „grădina copiilor”, a fost creat în 1840 de pedagogul Friedrich Fröbel. Multe limbi l-au preluat.', 'der Kindergarten', 'grădinița', 'https://en.wikipedia.org/wiki/Friedrich_Fr%C3%B6bel'],
  ['currywurst', 'turm', 'Berlinul o consideră pe Herta Heuwer inventatoarea sosului de Currywurst, în septembrie 1949. Cine a fost de fapt primul nu se știe sigur.', 'die Wurst', 'cârnatul', 'https://www.dpma.de/entdecken/hintergrund/essen-trinken/spirit-of-currywurst'],
  ['oktoberfest', 'schloss', 'Oktoberfest a pornit de la o nuntă: în octombrie 1810 s-a căsătorit prințul moștenitor al Bavariei, Ludwig. Astăzi festivalul începe în septembrie.', 'die Hochzeit', 'nunta', 'https://www.history.com/articles/oktoberfest-origins'],
  ['dom-inaltime', 'dom', 'Când a fost terminat, în 1880, Domul din Köln era cea mai înaltă clădire din lume: 157 de metri.', 'hoch', 'înalt', 'https://www.deutschland.de/de/topic/kultur/koelner-dom-geschichte-bedeutung-architektur'],
  ['eszett', 'holsten', 'Litera ß are și majusculă, ẞ, dar abia din 2017 este admisă oficial.', 'der Buchstabe', 'litera', 'https://www.rechtschreibrat.com/DOX/rfdr_PM_2017-06-29_Aktualisierung_Regelwerk.pdf'],
  ['unitate', 'tor', 'Ziua națională a Germaniei este 3 octombrie: în 1990, în acea zi, cele două state germane s-au unit.', 'der Feiertag', 'ziua liberă, sărbătoarea', 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/145440/3-oktober-tag-der-deutschen-einheit/'],
  ['gutenberg', 'fachwerk', 'Gutenberg a tipărit la Mainz, până pe la 1455, aproximativ 180 de Biblii. Se mai păstrează 48 sau 49.', 'der Buchdruck', 'tiparul', 'https://www.mainz.de/en/microsite/gutenberg-museum/Forschung_Sammlung_/Gutenberg_Bibeln'],
  ['speicher-piloni', 'speicher', 'Depozitele de cărămidă din Speicherstadt, la Hamburg, stau pe mii de stâlpi de stejar bătuți în pământ. Din 2015 sunt în patrimoniul mondial UNESCO.', 'der Speicher', 'depozitul, magazia (dar și memoria calculatorului)', 'https://www.hamburg.de/tourismus/sehenswuerdigkeiten/speicherstadt-301600'],
  ['ulm', 'dom', 'Turnul catedralei din Ulm, de peste 161 de metri, a fost cel mai înalt turn de biserică din lume până în 2025, când l-a depășit Sagrada Família din Barcelona.', 'der Kirchturm', 'turnul bisericii', 'https://www.zdfheute.de/panorama/kirchturm-ulm-barcelona-rekord-100.html'],
  ['schloss-unesco', 'schloss', 'Din iulie 2025, castelele regelui Ludwig al II-lea, printre care Neuschwanstein, sunt în patrimoniul mondial UNESCO.', 'das Welterbe', 'patrimoniul mondial', 'https://www.muenchen.de/freizeit/ausflugsziele/schloss-neuschwanstein'],
  ['grimm', 'fachwerk', 'Frații Grimm n-au scris doar povești. În 1838 au început un mare dicționar al limbii germane, pe care alții l-au terminat abia în 1961.', 'das Wörterbuch', 'dicționarul', 'https://en.wikipedia.org/wiki/Deutsches_W%C3%B6rterbuch'],
  ['die-46', 'meer', 'Din substantivele acestei aplicații, 46% sunt cu die, 35% cu der și doar 19% cu das.', 'der Artikel', 'articolul', '']
];

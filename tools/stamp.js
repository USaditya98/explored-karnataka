// Run this after every change to app.js, styles.css or index.html, together with raising SHELL in sw.js:
//   node tools/stamp.js
// It copies the SHELL version number from sw.js onto the app.js and styles.css links in index.html and onto the
// matching entries in sw.js. A new number means a new address, so a phone can never pair a new index.html
// with an old script, and the old pair stays saved until the new one is ready.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const read = f => { const t = fs.readFileSync(path.join(root, f), 'utf8'); return [t.includes('\r\n'), t.replace(/\r\n/g, '\n')]; };
const write = (f, crlf, t) => fs.writeFileSync(path.join(root, f), crlf ? t.replace(/\n/g, '\r\n') : t);

const [swCrlf, sw] = read('sw.js');
const m = /const SHELL = 'ka-shell-v(\d+)'/.exec(sw);
if (!m) throw new Error('SHELL version not found in sw.js');
const n = m[1];
const re = /\b(app\.js|styles\.css)\?v=\d+/g;

// the version shown in Settings: the same number, and the date it first changed
const [apCrlf, ap] = read('app.js');
const vm = /const APPV=(\d+),APPD='([^']*)';/.exec(ap);
if (!vm) throw new Error('APPV line not found in app.js');
const today = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const ap2 = vm[1] === n ? ap : ap.replace(vm[0], "const APPV=" + n + ",APPD='" + today + "';");
if (ap2 !== ap) write('app.js', apCrlf, ap2);

const [htCrlf, ht] = read('index.html');
const ht2 = ht.replace(re, '$1?v=' + n);
const sw2 = sw.replace(re, '$1?v=' + n);
if (!/app\.js\?v=/.test(ht2) || !/styles\.css\?v=/.test(ht2)) throw new Error('index.html has no app.js or styles.css link');
if (!/app\.js\?v=/.test(sw2) || !/styles\.css\?v=/.test(sw2)) throw new Error('sw.js SHELL_FILES has no app.js or styles.css');
if (ht2 !== ht) write('index.html', htCrlf, ht2);
if (sw2 !== sw) write('sw.js', swCrlf, sw2);
for (const f of ['app.js', 'styles.css']) if (!fs.existsSync(path.join(root, f))) throw new Error(f + ' is missing');
const rn = /const RELNOTES=\[\s*\[(\d+),/.exec(ap2);
if (!rn || rn[1] !== n) console.warn('WARNING: the newest entry in RELNOTES (app.js) is version ' + (rn ? rn[1] : 'none') + ', not ' + n + '. Add release notes for this version.');
console.log('stamped app.js and styles.css with v=' + n + ', version shown: ' + n + (vm[1] === n ? ' (date kept)' : ' (' + today + ')'));

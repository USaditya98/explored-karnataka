// Explored Karnataka Pro: make your signing key once, then a code for each buyer.
//
//   node tools/pro-code.js setup          once: makes your private key and puts the public half into app.js
//   node tools/pro-code.js "Buyer name"   prints a code to send to that buyer
//
// The private key is saved in your user folder, never in this project. Anyone who has it can make Pro codes,
// so do not share it or commit it, and keep a copy somewhere safe: without it you cannot make codes that
// match the app. The check runs on the buyer's phone with no server, so it keeps honest people honest; someone
// who edits the app's code can get round it.
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const keyFile = process.env.KA_PRO_KEY || path.join(os.homedir(), '.explored-karnataka', 'pro-private-key.pem');
const appFile = path.join(__dirname, '..', 'app.js');
const arg = process.argv.slice(2).join(' ').trim();
const die = m => { console.error(m); process.exit(1); };
const KEYLINE = /const PRO_KEY='([^']*)';/;
const appKey = () => (KEYLINE.exec(fs.readFileSync(appFile, 'utf8')) || die('PRO_KEY line not found in app.js'))[1];
const publicOf = priv => crypto.createPublicKey(priv).export({ type: 'spki', format: 'der' }).toString('base64');

if (!arg) die('Usage:\n  node tools/pro-code.js setup\n  node tools/pro-code.js "Buyer name"');

if (arg === 'setup') {
  const already = appKey();
  let priv;
  if (fs.existsSync(keyFile)) priv = crypto.createPrivateKey(fs.readFileSync(keyFile));
  else {
    if (already) die('app.js already has a public key, but your private key is not at\n  ' + keyFile +
      '\nPut your saved copy there. Making a new key would stop every code already sold from working.');
    priv = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' }).privateKey;
    fs.mkdirSync(path.dirname(keyFile), { recursive: true });
    fs.writeFileSync(keyFile, priv.export({ type: 'pkcs8', format: 'pem' }), { mode: 0o600, flag: 'wx' });
  }
  const pub = publicOf(priv);
  if (already && already !== pub) die('The key at ' + keyFile + ' does not match the one in app.js. Nothing changed.');
  const s = fs.readFileSync(appFile, 'utf8');
  fs.writeFileSync(appFile, s.replace(KEYLINE, () => "const PRO_KEY='" + pub + "';"));
  console.log('Private key: ' + keyFile + '\nKeep a safe copy of it. Pro is now switched on in app.js.\n' +
    'Release as usual: raise the version in sw.js, run node tools/stamp.js, commit and push.');
} else {
  if (!appKey()) die('Run this first: node tools/pro-code.js setup');
  if (!fs.existsSync(keyFile)) die('Private key not found at ' + keyFile);
  const priv = crypto.createPrivateKey(fs.readFileSync(keyFile));
  if (publicOf(priv) !== appKey()) die('The private key does not match the one in app.js, so the code would not work.');
  const body = Buffer.from(JSON.stringify({ n: arg.slice(0, 40), d: new Date().toISOString().slice(0, 10) })).toString('base64url');
  const sig = crypto.sign('sha256', Buffer.from(body), { key: priv, dsaEncoding: 'ieee-p1363' }).toString('base64url');
  console.log('KA1.' + body + '.' + sig);
}

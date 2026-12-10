const fs = require('fs');
const path = require('path');

const root = __dirname;
const out = path.join(root, 'dist');

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

fs.copyFileSync(path.join(root, 'index.html'), path.join(out, 'index.html'));

const assets = path.join(root, 'assets');
if (fs.existsSync(assets)) fs.cpSync(assets, path.join(out, 'assets'), { recursive: true });

const env = process.env;
let firebase = null;
if (env.FIREBASE_CONFIG_JSON) {
  try { firebase = JSON.parse(env.FIREBASE_CONFIG_JSON); } catch (e) { console.warn('Ignored invalid FIREBASE_CONFIG_JSON'); }
}
const pick = (k, v) => { if (v) (firebase = firebase || {})[k] = v; };
pick('apiKey', env.FIREBASE_API_KEY);
pick('authDomain', env.FIREBASE_AUTH_DOMAIN);
pick('projectId', env.FIREBASE_PROJECT_ID);
pick('storageBucket', env.FIREBASE_STORAGE_BUCKET);
pick('messagingSenderId', env.FIREBASE_MESSAGING_SENDER_ID);
pick('appId', env.FIREBASE_APP_ID);
const room = env.ROSTRUM_ROOM || env.FIREBASE_ROOM || '';
let advisorPageEnabled;
if (env.ADVISOR_PAGE_ENABLED != null && env.ADVISOR_PAGE_ENABLED.trim() !== '') {
  const flag = env.ADVISOR_PAGE_ENABLED.trim().toLowerCase();
  if (['1', 'true', 'yes', 'on'].includes(flag)) advisorPageEnabled = true;
  else if (['0', 'false', 'no', 'off'].includes(flag)) advisorPageEnabled = false;
  else throw new Error('ADVISOR_PAGE_ENABLED must be a boolean (true/false).');
}
const config = {};
if (firebase && firebase.apiKey && firebase.projectId) config.firebase = firebase;
if (room) config.room = room;
if (advisorPageEnabled !== undefined) config.advisorPageEnabled = advisorPageEnabled;

const configSource =
  '/* Local fallback config. The officer password is verified at runtime by\n' +
  '   the edge function in edge-functions/api/officer-auth.js using the\n' +
  '   OFFICER_PASSWORD environment variable. Optional Firebase config enables\n' +
  '   automatic cross-device sync. */\n' +
  'window.ROSTRUM_CONFIG = Object.assign(' + JSON.stringify(config) + ', window.ROSTRUM_CONFIG || {});\n' +
  (advisorPageEnabled === undefined ? '' : 'window.ROSTRUM_CONFIG.advisorPageEnabled = ' + JSON.stringify(advisorPageEnabled) + ';\n');

const distConfig = path.join(out, 'config.js');
if (config.firebase) {
  fs.writeFileSync(distConfig, configSource, 'utf8');
} else if (fs.existsSync(path.join(root, 'config.js'))) {
  fs.copyFileSync(path.join(root, 'config.js'), distConfig);
  if (advisorPageEnabled !== undefined) {
    fs.appendFileSync(
      distConfig,
      '\nwindow.ROSTRUM_CONFIG.advisorPageEnabled = ' + JSON.stringify(advisorPageEnabled) + ';\n',
      'utf8'
    );
  }
} else {
  fs.writeFileSync(distConfig, configSource, 'utf8');
}

console.log(
  'Rostrum build complete -> dist/' + (config.firebase ? ' (Firebase sync configured)' : ' (officer password checked at runtime by EdgeOne)')
);

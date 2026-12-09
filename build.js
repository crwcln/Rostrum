const fs = require('fs');
const path = require('path');

const root = __dirname;
const out = path.join(root, 'dist');

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

fs.copyFileSync(path.join(root, 'index.html'), path.join(out, 'index.html'));

const configSource =
  '/* Local fallback config. The officer password is verified at runtime by\n' +
  '   the edge function in edge-functions/api/officer-auth.js using the\n' +
  '   OFFICER_PASSWORD environment variable. */\n' +
  'window.ROSTRUM_CONFIG = window.ROSTRUM_CONFIG || {};\n';

fs.writeFileSync(path.join(out, 'config.js'), configSource, 'utf8');

console.log(
  'Rostrum build complete -> dist/ (officer password checked at runtime by EdgeOne)'
);

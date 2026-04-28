// inbuiltModules.js — Demonstrating os, path, url modules

const os   = require('os');
const path = require('path');
const url  = require('url');

// ─── OS MODULE ────────────────────────────────────────────────
console.log('=== OS MODULE ===');
console.log('Hostname      :', os.hostname());
console.log('Platform      :', os.platform());
console.log('Architecture  :', os.arch());
console.log('CPU Cores     :', os.cpus().length);
console.log('Total Memory  :', (os.totalmem() / 1024 / 1024 / 1024).toFixed(2), 'GB');
console.log('Free Memory   :', (os.freemem()  / 1024 / 1024 / 1024).toFixed(2), 'GB');
console.log('Home Dir      :', os.homedir());
console.log('Temp Dir      :', os.tmpdir());
console.log('Uptime        :', Math.floor(os.uptime() / 60), 'minutes');
console.log();

// ─── PATH MODULE ──────────────────────────────────────────────
console.log('=== PATH MODULE ===');
const samplePath = '/home/arjun/projects/lab/app.js';
console.log('dirname       :', path.dirname(samplePath));
console.log('basename      :', path.basename(samplePath));
console.log('extname       :', path.extname(samplePath));
console.log('join          :', path.join('/home', 'arjun', 'projects', 'lab'));
console.log('resolve       :', path.resolve('app.js'));
console.log('parse         :', path.parse(samplePath));
console.log();

// ─── URL MODULE ────────────────────────────────────────────────
console.log('=== URL MODULE ===');
const myURL = new URL('https://college.edu/students?name=Arjun&roll=101#profile');
console.log('href          :', myURL.href);
console.log('protocol      :', myURL.protocol);
console.log('hostname      :', myURL.hostname);
console.log('pathname      :', myURL.pathname);
console.log('search        :', myURL.search);
console.log('hash          :', myURL.hash);
console.log('searchParams  :');
myURL.searchParams.forEach((value, key) => {
  console.log(`  ${key} = ${value}`);
});

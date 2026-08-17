const fs = require('fs');
const path = require('path');
const output = path.join(__dirname, 'dist');
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const item of ['index.html', 'styles.css', 'app.js', 'assets']) fs.cpSync(path.join(__dirname, item), path.join(output, item), { recursive: true });
const apiBase = (process.env.API_BASE_URL || 'http://localhost:3000/api').replace(/\/$/, '');
fs.writeFileSync(path.join(output, 'config.js'), `window.__APP_CONFIG__ = { API_BASE_URL: ${JSON.stringify(apiBase)} };\n`);
console.log(`Frontend built with API_BASE_URL=${apiBase}`);

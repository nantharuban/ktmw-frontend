const fs = require('fs');
const path = require('path');

const candidateDirs = ['app', 'pages', path.join('src', 'app'), path.join('src', 'pages')];
let targetDir = null;

for (const dir of candidateDirs) {
  const fullPath = path.join(__dirname, dir);
  if (fs.existsSync(fullPath)) {
    targetDir = fullPath;
    break;
  }
}

if (!targetDir) {
  console.error('❌ No routing folder found (app/pages/src/app/src/pages)');
  process.exit(1);
}

function scanPages(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  entries.forEach(entry => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanPages(fullPath);
    } else if (entry.isFile() && /\.(tsx|js|jsx)$/.test(entry.name)) {
      console.log(fullPath.replace(__dirname, ''));
    }
  });
}

console.log(`📄 Scanning files in ${targetDir.replace(__dirname, '')}...`);
scanPages(targetDir);
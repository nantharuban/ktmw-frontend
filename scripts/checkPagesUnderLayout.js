const fs = require('fs');
const path = require('path');

const appDir = path.join(__dirname, 'src', 'app');

function findPages(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...findPages(fullPath));
    } else if (entry.name === 'page.tsx') {
      results.push(fullPath);
    }
  }

  return results;
}

function checkLayout(folder) {
  const layoutPath = path.join(folder, 'layout.tsx');
  if (!fs.existsSync(layoutPath)) return '❌ No layout.tsx';

  const content = fs.readFileSync(layoutPath, 'utf8');
  if (content.includes('<Header') || content.includes('<Nav')) {
    return '✅ Layout includes Header/Nav';
  } else {
    return '⚠️ Layout exists but missing Header/Nav';
  }
}

function auditPages() {
  const pages = findPages(appDir);
  const report = [];

  for (const pagePath of pages) {
    const folder = path.dirname(pagePath);
    const route = folder.replace(appDir, '').replace(/\\/g, '/');
    const layoutStatus = checkLayout(folder);
    report.push({ route, layoutStatus });
  }

  console.log('\n📋 Page Layout Audit:\n');
  report.forEach(({ route, layoutStatus }) => {
    console.log(`${route || '/'} → ${layoutStatus}`);
  });
}

auditPages();

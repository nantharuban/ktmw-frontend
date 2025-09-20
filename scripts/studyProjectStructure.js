const fs = require("fs");
const path = require("path");

const appDir = path.join(__dirname, "..", "src", "app");

function findPages(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...findPages(fullPath));
    } else if (entry.name === "page.tsx") {
      results.push(fullPath);
    }
  }

  return results;
}

function analyzePage(pagePath) {
  const folder = path.dirname(pagePath);
  const route = folder.replace(appDir, "").replace(/\\/g, "/") || "/";
  const layoutPath = path.join(folder, "layout.tsx");
  const hasLocalLayout = fs.existsSync(layoutPath);

  const content = fs.readFileSync(pagePath, "utf8");
  const importsHeader = /import\s+Header\s+from\s+["'][^"']+["']/.test(content);
  const importsFooter = /import\s+Footer\s+from\s+["'][^"']+["']/.test(content);
  const usesJSX = /<\w+/.test(content);
  const hasReactImport = /import\s+React(?:\s*,|\s+{)?\s*.*from\s+["']react["']/.test(content);
  const isClientComponent = content.includes('"use client"');

  // Classification logic
  let status = "✅ safe";
  if (hasLocalLayout || importsHeader || importsFooter) {
    status = "⚠️ manual";
  }
  if (usesJSX && !hasReactImport && !isClientComponent) {
    status = "❌ unsafe";
  }

  return {
    route,
    status,
    hasLocalLayout,
    importsHeader,
    importsFooter,
    usesJSX,
    hasReactImport,
    isClientComponent,
  };
}

function runStudy() {
  const pages = findPages(appDir);
  const report = pages.map(analyzePage);

  console.log("\n📘 Learn-Safe Project Map:\n");
  report.forEach((r) => {
    const layout = r.hasLocalLayout ? "🧱 Local layout" : "↪️ Inherits global";
    const header = r.importsHeader ? "🧩 Header imported" : "";
    const footer = r.importsFooter ? "🧩 Footer imported" : "";
    const jsx = r.usesJSX ? "✅ JSX" : "❌ No JSX";
    const react = r.hasReactImport ? "" : r.isClientComponent ? "⚠️ JSX with 'use client'" : "⚠️ Missing React import";

    console.log(`${r.route} → ${r.status} | ${layout} ${jsx} ${react} ${header} ${footer}`);
  });
}

runStudy();

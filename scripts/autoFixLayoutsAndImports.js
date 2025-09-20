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

function classifyPage(pagePath) {
  const folder = path.dirname(pagePath);
  const route = folder.replace(appDir, "").replace(/\\/g, "/") || "/";
  const layoutPath = path.join(folder, "layout.tsx");
  const hasLocalLayout = fs.existsSync(layoutPath);

  const content = fs.readFileSync(pagePath, "utf8");
  const importsHeader = /import\s+Header\s+from\s+["'][^"']+["']/.test(content);
  const importsFooter = /import\s+Footer\s+from\s+["'][^"']+["']/.test(content);
  const usesJSX = /<\w+/.test(content);
  const hasReactImport = /import\s+React\s+from\s+["']react["']/.test(content);

  let status = "safe";
  if (hasLocalLayout || importsHeader || importsFooter) status = "manual";
  if (usesJSX && !hasReactImport) status = "unsafe";

  return {
    route,
    folder,
    pagePath,
    layoutPath,
    status,
    usesJSX,
    hasReactImport,
  };
}

function createLayoutFile(layoutPath) {
  const layoutContent = `// [slot:layout-generated]
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
`;
  fs.writeFileSync(layoutPath, layoutContent, "utf8");
}

function insertReactImport(pagePath) {
  let content = fs.readFileSync(pagePath, "utf8");
  if (!content.includes("import React")) {
    content = `// [slot:react-import-added]\nimport React from "react";\n` + content;
    fs.writeFileSync(pagePath, content, "utf8");
    return true;
  }
  return false;
}

function runAutoFix() {
  const pages = findPages(appDir);
  const report = [];

  pages.map(classifyPage).forEach((page) => {
    const { route, status, layoutPath, usesJSX, hasReactImport, pagePath } = page;

    if (status !== "safe") {
      report.push(`${route} → ❌ Skipped (${status})`);
      return;
    }

    let fixed = [];

    if (!fs.existsSync(layoutPath)) {
      createLayoutFile(layoutPath);
      fixed.push("🧱 layout.tsx created");
    }

    if (usesJSX && !hasReactImport) {
      insertReactImport(pagePath);
      fixed.push("⚛️ React import added");
    }

    const fixNote = fixed.length ? fixed.join(", ") : "✅ Already clean";
    report.push(`${route} → ✅ Fixed: ${fixNote}`);
  });

  console.log("\n🛠️ Auto-Fix Report:\n");
  report.forEach((line) => console.log(line));
}

runAutoFix();

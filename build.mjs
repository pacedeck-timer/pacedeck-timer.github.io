// Builds every version of PaceDeck Timer from the one source file, pacedeck.html.
//   docs/                       home-screen app (PWA) for iPhone etc. — publish this folder
//   pacedeck-desktop/src/index.html   main window of the Windows app
// pacedeck.html itself is also what gets published as the Claude artifact.
// Usage: node build.mjs
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { createHash } from "node:crypto";

const src = readFileSync("pacedeck.html", "utf8");
const hash = createHash("sha256").update(src).update(readFileSync("web-src/sw.js")).digest("hex").slice(0, 10);

const pwaHead = `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="PaceDeck">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="theme-color" content="#e9edf1" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0b1016" media="(prefers-color-scheme: dark)">
`;
// Keep controls clear of the iPhone's home indicator (the artifact viewer does this for the web version).
const pwaTail = `
<style>
body { padding-bottom: max(16px, env(safe-area-inset-bottom, 0px)); }
</style>
`;

mkdirSync("docs/icons", { recursive: true });
writeFileSync("docs/index.html", `<!doctype html>\n<html lang="ja">\n<head>\n${pwaHead}${src}${pwaTail}`);
writeFileSync("docs/sw.js", readFileSync("web-src/sw.js", "utf8").replaceAll("__VERSION__", hash));
copyFileSync("web-src/manifest.webmanifest", "docs/manifest.webmanifest");
for (const f of ["icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"]) {
  copyFileSync(`web-src/icons/${f}`, `docs/icons/${f}`);
}
writeFileSync("docs/.nojekyll", "");

writeFileSync("pacedeck-desktop/src/index.html", `<!doctype html>\n<html lang="ja">\n${src}`);

console.log(`built docs/ and desktop index.html (version ${hash})`);

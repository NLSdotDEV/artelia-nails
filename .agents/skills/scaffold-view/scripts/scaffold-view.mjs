#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

function toPascalCase(kebab) {
  return kebab
    .split("-")
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join("");
}

function printUsage() {
  console.log(
    "Usage: node .agents/skills/scaffold-view/scripts/scaffold-view.mjs <view-name> [--route <app-route>]"
  );
}

const args = process.argv.slice(2);
if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
  printUsage();
  process.exit(0);
}

const viewName = args[0];
if (!/^[a-z][a-z0-9-]*$/.test(viewName)) {
  console.error(
    `Error: <view-name> must be lowercase kebab-case (got "${viewName}").`
  );
  process.exit(1);
}

let routeSegment = null;
const routeIdx = args.indexOf("--route");
if (routeIdx !== -1) {
  routeSegment = args[routeIdx + 1]?.replace(/^\/+|\/+$/g, "") ?? "";
  if (!routeSegment) {
    console.error("Error: --route requires a non-empty route path (e.g. login).");
    process.exit(1);
  }
}

const rootDir = process.cwd();
const pascalName = toPascalCase(viewName);
const viewDir = path.join(rootDir, "views", viewName);
const componentsDir = path.join(viewDir, "components");
const servicesDir = path.join(viewDir, "services");
const viewFile = path.join(viewDir, `${viewName}.view.tsx`);
const serviceFile = path.join(servicesDir, `${viewName}.service.ts`);

if (fs.existsSync(viewDir)) {
  console.error(`Error: View directory already exists at views/${viewName}`);
  process.exit(1);
}

fs.mkdirSync(componentsDir, { recursive: true });
fs.mkdirSync(servicesDir, { recursive: true });
fs.writeFileSync(path.join(componentsDir, ".gitkeep"), "");

fs.writeFileSync(
  serviceFile,
  `// Logic and data operations specific to the ${viewName} view.\nexport {};\n`
);

fs.writeFileSync(
  viewFile,
  `export function ${pascalName}View() {\n  return (\n    <section>\n      <h1>${pascalName}</h1>\n    </section>\n  );\n}\n`
);

console.log(`Created views/${viewName}/${viewName}.view.tsx`);
console.log(`Created views/${viewName}/components/.gitkeep`);
console.log(`Created views/${viewName}/services/${viewName}.service.ts`);

if (routeSegment) {
  const pageDir = path.join(rootDir, "app", routeSegment);
  const pageFile = path.join(pageDir, "page.tsx");
  if (fs.existsSync(pageFile)) {
    console.error(`Warning: app/${routeSegment}/page.tsx already exists; skipped.`);
  } else {
    fs.mkdirSync(pageDir, { recursive: true });
    fs.writeFileSync(
      pageFile,
      `import { ${pascalName}View } from "@/views/${viewName}/${viewName}.view";\n\nexport default function ${pascalName}Page() {\n  return <${pascalName}View />;\n}\n`
    );
    console.log(`Created app/${routeSegment}/page.tsx`);
  }
}

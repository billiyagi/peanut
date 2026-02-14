import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rulesDir = path.resolve(__dirname, "../registry/rules");

const instruction = `
> [!IMPORTANT]
> Always read \`peanut.toon\` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.
`;

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach((f) => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir(rulesDir, (filePath) => {
  if (!filePath.endsWith(".md") || filePath.includes("cursorignore")) return;

  let content = fs.readFileSync(filePath, "utf8");

  if (content.includes("peanut.toon")) return; // Already updated

  let newContent;
  if (content.startsWith("---")) {
    const secondDashIndex = content.indexOf("---", 3);
    if (secondDashIndex !== -1) {
      const endOfFrontmatter = content.indexOf("\n", secondDashIndex + 3);
      newContent =
        content.slice(0, endOfFrontmatter + 1) +
        instruction +
        content.slice(endOfFrontmatter + 1);
    } else {
      newContent = instruction + "\n" + content;
    }
  } else {
    newContent = instruction + "\n" + content;
  }

  fs.writeFileSync(filePath, newContent);
  console.log(`Updated: ${path.relative(rulesDir, filePath)}`);
});

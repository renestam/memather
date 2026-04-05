import { generateId } from "../utils/generateId.ts";
import fs from "fs";
import path from "path";

// recursively collect all .mdx files from a folder
function getAllMdxFiles(dir: string): string[] {
  let results: string[] = [];
  const list = fs.readdirSync(dir);

  for (const file of list) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      results = results.concat(getAllMdxFiles(filePath));
    } else if (file.endsWith(".mdx")) {
      results.push(filePath);
    }
  }

  return results;
}

function generateIdPathRecord(): string[] {
  return getAllMdxFiles('lessons').map(v => 
    `"'${generateId()}': '${v.replace(/\\/g, '/').substring(8, v.length - 4)}'"`
  );
}

console.log(generateIdPathRecord());

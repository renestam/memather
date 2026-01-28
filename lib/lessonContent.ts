import fs from "fs";
import path from "path";
import matter from "gray-matter";

const DIR = path.join(process.cwd(), "lessons");

export function getLessonContent(file: string) {
  const fullPath = path.join(DIR, `${file}.mdx`);
  const raw = fs.readFileSync(fullPath, "utf8");

  const { content } = matter(raw);

  return content;
}

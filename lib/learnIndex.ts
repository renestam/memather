import fs from "fs";
import path from "path";
import matter from "gray-matter";
// import { LessonMeta } from "@/app/learn/[lesson]/lessonTypes";

export type LessonMeta = {
  id: string;
  title: string;
  difficulty?: "beginner" | "intermediate" | "advanced";
};


const DIR = path.join(process.cwd(), "lessons"); // top-level lessons folder

type LessonEntry = {
  file: string; // relative path from /lessons
  meta: LessonMeta;
};

// Recursively collect all .mdx files
function getAllFiles(dir: string): string[] {
  let results: string[] = [];
  const list = fs.readdirSync(dir);

  for (const file of list) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      results = results.concat(getAllFiles(filePath));
    } else if (file.endsWith(".mdx")) {
      results.push(filePath);
    }
  }

  return results;
}

export function buildLessonIndex() {
  const index: Record<string, LessonEntry> = {};
  const files = getAllFiles(DIR);

  for (const fullPath of files) {
    const raw = fs.readFileSync(fullPath, "utf8");
    const parsed = matter(raw);
    const data = parsed.data as LessonMeta;

    if (!data?.id) throw new Error(`${fullPath} is missing an id`);
    if (index[data.id])
      throw new Error(`Duplicate lesson id "${data.id}" in ${fullPath} and ${index[data.id].file}`);

    // store relative path from /lessons for dynamic import
    const relativeFile = path.relative(DIR, fullPath).replace(/\\/g, "/").replace(".mdx", "");

    index[data.id] = {
      file: relativeFile,
      meta: data,
    };
  }

  return index;
}

const lessons = buildLessonIndex();

export function getLessonById(id: string) {
  return lessons[id] ?? null;
}

export function getAllLessonIds() {
  return Object.keys(lessons);
}

export type LessonResult = {
  id: string;
  file: string;
  meta: LessonMeta;
};

/**
 * Get all lessons inside a specific folder under the top-level lessons directory.
 * Accepts values like add, mul, or lessons/add and normalizes path separators.
 */
export function getLessonsInFolder(folder: string): LessonResult[] {
  const normalized = folder.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
  const rel = normalized.startsWith("lessons/") ? normalized.slice("lessons/".length) : normalized;

  if (!rel) {
    // empty - return all lessons
    return Object.entries(lessons).map(([id, entry]) => ({ id, ...entry }));
  }

  return Object.entries(lessons)
    .filter(([, entry]) => entry.file === rel || entry.file.startsWith(rel + "/"))
    .map(([id, entry]) => ({ id, ...entry }));
}

// console.log("DIR = ", DIR);
// console.log(fs.readdirSync(DIR));
// console.log(getAllFiles(DIR));
// console.log("LESSON INDEX KEYS:", Object.keys(lessons));

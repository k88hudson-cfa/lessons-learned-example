import { readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitepress";
import type { DefaultTheme } from "vitepress";

interface LogSidebarItem {
  date: string;
  text: string;
  link: string;
}

const logDirectory = fileURLToPath(new URL("../log/", import.meta.url));

function readFrontmatterValue(frontmatter: string, key: string): string {
  const line = frontmatter
    .split(/\r?\n/)
    .find((entry) => entry.startsWith(`${key}:`));

  if (!line) {
    return "";
  }

  return line
    .slice(key.length + 1)
    .trim()
    .replace(/^["']|["']$/g, "");
}

function readLogSidebarItem(fileName: string): LogSidebarItem {
  const slug = basename(fileName, ".md");
  const content = readFileSync(join(logDirectory, fileName), "utf8");
  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
  const date = readFrontmatterValue(frontmatter, "date");
  const title = readFrontmatterValue(frontmatter, "title") || slug;

  return {
    date,
    text: date ? `${date} - ${title}` : title,
    link: `/log/${slug}`
  };
}

function buildLogSidebar(): DefaultTheme.SidebarItem[] {
  return readdirSync(logDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .filter((fileName) => fileName !== "index.md" && !fileName.startsWith("_"))
    .map(readLogSidebarItem)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(({ text, link }) => ({ text, link }));
}

export default defineConfig({
  title: "Lessons Learned",
  description: "Incident reports and lessons learned",
  base: process.env.BASE_PATH ?? "/",
  cleanUrls: true,
  markdown: {
    lineNumbers: true
  },
  themeConfig: {
    nav: [
      { text: "Incident Log", link: "/" },
      { text: "How to Add a Log", link: "/add-log" }
    ],
    sidebar: [
      {
        text: "Incident Reports",
        items: [
          { text: "How to Add a Log", link: "/add-log" },
          ...buildLogSidebar()
        ]
      }
    ],
    search: {
      provider: "local"
    }
  }
});

import { createContentLoader } from "vitepress";

export interface Incident {
  title: string;
  date: string;
  description: string;
  url: string;
}

function formatDate(value: unknown): string {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }

  if (typeof value === "string") {
    return value;
  }

  return "";
}

export default createContentLoader("log/*.md", {
  transform(raw): Incident[] {
    return raw
      .map(({ frontmatter, url }) => ({
        title: String(frontmatter.title ?? "Untitled incident"),
        date: formatDate(frontmatter.date),
        description: String(frontmatter.description ?? ""),
        url
      }))
      .filter((incident) => incident.date && incident.description)
      .sort((a, b) => b.date.localeCompare(a.date));
  }
});

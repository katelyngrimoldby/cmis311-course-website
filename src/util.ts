import { getCollection } from "astro:content";
import type { CollectionEntry } from "astro:content";

type GroupedChapters = Record<string, CollectionEntry<"chapters">[]>;

const chapters = await getCollection("chapters");

export const groupedChapters: GroupedChapters = chapters.reduce<GroupedChapters>(
  (acc, chapter) => {
    const key = chapter.data.category;
    acc[key] = [...(acc[key] ?? []), chapter];

    return acc;
  },
  {},
);

export const trimTitle = (title: string) => {
  return title.split(":")[0];
}
import type { MaguProductStoryContent } from "@/config/magu-story/types";

export interface InclusionRow {
  title: string;
  text: string;
}

/** Rows we can point at existing story text: materials and the return note. */
export function inclusionRows(story: MaguProductStoryContent): InclusionRow[] {
  const rows: InclusionRow[] = story.materials
    .filter((material) => material.name.trim() && material.specs.trim())
    .map((material) => ({
      title: material.name,
      text: material.specs,
    }));

  if (story.guarantee.note.trim()) {
    rows.push({
      title: `${story.guarantee.returnDays}-dnevni odstop`,
      text: story.guarantee.note,
    });
  }

  return rows;
}

export const MIN_SEPARATE_INCLUSION_ROWS = 4;

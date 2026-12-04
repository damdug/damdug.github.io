import { getCollection } from 'astro:content';

// A Note goes live at its frontmatter `date` plus this hour (UTC).
// 15:00 UTC = 7:00 am Pacific (Tijuana) in winter, 8:00 am in summer.
const PUBLISH_HOUR_UTC = 15;

// Preload a Note by deploying it with a future `date`. It appears on its own
// at that date and hour, with no redeploy. `draft: true` always keeps it hidden.
// In local dev (npm run dev) every non-draft Note shows, so you can preview
// scheduled Notes before they go live.
export async function getPublishedNotes() {
  const now = Date.now();
  const notes = await getCollection('notes', ({ data }) => {
    if (data.draft) return false;
    if (import.meta.env.DEV) return true;
    return data.date.getTime() + PUBLISH_HOUR_UTC * 3600 * 1000 <= now;
  });
  return notes.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// Short edge cache so a Note appears within the hour of its publish time
// without a redeploy, and visitors still get fast pages.
export const NOTES_CACHE_CONTROL = 'public, s-maxage=900, stale-while-revalidate=3600';

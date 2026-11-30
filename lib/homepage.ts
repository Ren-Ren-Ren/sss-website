import fs from "fs";
import path from "path";

const DIR = path.join(process.cwd(), "public/homepage");
const VIDEO_EXT = /\.(mp4|mov)$/i;

// Every video file dropped into public/homepage/ becomes a candidate for
// the hero reel — no naming convention, no code change needed to add or
// remove one. Sorted so the server-rendered default (first item) is
// deterministic; VideoHero picks randomly among these on the client.
// (Lives in public/, not content/, because it has to be a real servable
// file — content/homepage only holds non-served notes like README.txt.)
export function getHomepageVideos(): string[] {
  // Git doesn't track empty folders, so if every reel is removed this
  // directory doesn't exist at all on a fresh clone (Vercel) — readdirSync
  // would throw and fail the whole build. An empty pool is valid instead.
  if (!fs.existsSync(DIR)) return [];
  const files = fs.readdirSync(DIR).filter((f) => VIDEO_EXT.test(f));
  files.sort();
  return files.map((f) => `/homepage/${encodeURIComponent(f)}`);
}

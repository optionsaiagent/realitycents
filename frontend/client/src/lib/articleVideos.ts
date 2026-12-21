/**
 * In-article companion videos. Article.tsx and prerender.mjs both read
 * articleVideos.json so a video's chapters, poster, and VideoObject stay
 * in one place.
 *
 * Poster paths must be self-hosted under /public (no YouTube CDN thumbnails
 * as the primary image). The YouTube ID is the playback source only.
 */
import articleVideosJson from "@/lib/articleVideos.json";
import { type VideoChapter } from "@/lib/featuredVideo";

export interface ArticleVideoConfig {
  youtubeId: string;
  title: string;
  poster: string;
  duration: string;
  uploadDate: string;
  chapters: VideoChapter[];
}

export const ARTICLE_VIDEOS = articleVideosJson as Record<string, ArticleVideoConfig>;

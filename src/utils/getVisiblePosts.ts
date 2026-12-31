import { getPosts, getToday, type Post } from "../data/posts";

/**
 * The blog posts a visitor can read now, newest first. Local runs and pull request
 * previews also show the ones whose day hasn't come.
 */
export function getVisiblePosts(): Post[] {
  const showsUpcoming = import.meta.env.DEV || import.meta.env.VITE_SHOW_UPCOMING_POSTS === "true";
  return getPosts(showsUpcoming ? null : getToday());
}

import { PostItem } from "@/services/communityService";

export function sortPostsByUpvotes(posts: PostItem[]): PostItem[] {
  return [...posts].sort((a, b) => b.upvotes - a.upvotes);
}

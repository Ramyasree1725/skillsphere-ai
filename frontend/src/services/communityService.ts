import { apiClient } from "./api";

export interface PostItem {
  id: string;
  authorName: string;
  title: string;
  body: string;
  category: string;
  upvotes: number;
  comments: { id: string; authorName: string; body: string }[];
}

export interface NotificationItem {
  id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
}

export async function fetchCommunityPosts(): Promise<PostItem[]> {
  const { data } = await apiClient.get<{ success: boolean; posts: PostItem[] }>(
    "/community/posts"
  );
  return data.posts;
}

export async function createCommunityPost(payload: {
  title: string;
  body: string;
  category: "Q&A" | "Study Group" | "Project Showcase";
}) {
  const { data } = await apiClient.post<{ success: boolean; post: PostItem }>(
    "/community/posts",
    payload
  );
  return data.post;
}

export async function upvoteCommunityPost(postId: string) {
  const { data } = await apiClient.post<{ success: boolean; post: PostItem }>(
    `/community/posts/${postId}/upvote`
  );
  return data.post;
}

export async function fetchNotifications(): Promise<NotificationItem[]> {
  const { data } = await apiClient.get<{
    success: boolean;
    notifications: NotificationItem[];
  }>("/notifications");
  return data.notifications;
}

export async function markNotificationAsRead(id: string) {
  await apiClient.patch(`/notifications/${id}/read`);
}

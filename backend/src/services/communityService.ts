export interface ForumPost {
  id: string;
  authorId: string;
  authorName: string;
  title: string;
  body: string;
  category: "Q&A" | "Study Group" | "Project Showcase";
  upvotes: number;
  comments: { id: string; authorName: string; body: string; createdAt: string }[];
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  type: "course" | "interview" | "job" | "community" | "system";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface ModerationReport {
  id: string;
  reporterId: string;
  targetType: "post" | "comment" | "course" | "job";
  targetId: string;
  reason: string;
  status: "Open" | "Resolved" | "Dismissed";
}

const posts: ForumPost[] = [
  {
    id: "post-1",
    authorId: "student-1",
    authorName: "Ananya",
    title: "Best way to structure JWT refresh tokens in Express?",
    body: "Should refresh tokens be rotated on every /refresh call?",
    category: "Q&A",
    upvotes: 7,
    comments: [
      {
        id: "c-1",
        authorName: "Mentor Vikram",
        body: "Yes! Rotate refresh tokens and store token hashes or family IDs to detect reuse.",
        createdAt: new Date().toISOString(),
      },
    ],
    createdAt: new Date().toISOString(),
  },
];

const notifications: NotificationItem[] = [
  {
    id: "notif-1",
    userId: "demo-student",
    type: "course",
    title: "Welcome to SkillSphere AI",
    message: "Your personalized MERN + AI learning roadmap is ready.",
    read: false,
    createdAt: new Date().toISOString(),
  },
];

const reports: ModerationReport[] = [];

export function listPosts() {
  return posts;
}

export function createPost(
  authorId: string,
  authorName: string,
  payload: Pick<ForumPost, "title" | "body" | "category">
) {
  const post: ForumPost = {
    id: `post-${posts.length + 1}`,
    authorId,
    authorName,
    ...payload,
    upvotes: 0,
    comments: [],
    createdAt: new Date().toISOString(),
  };
  posts.unshift(post);
  return post;
}

export function upvotePost(postId: string) {
  const post = posts.find((p) => p.id === postId);
  if (!post) return null;
  post.upvotes += 1;
  return post;
}

export function addComment(postId: string, authorName: string, body: string) {
  const post = posts.find((p) => p.id === postId);
  if (!post) return null;
  post.comments.push({
    id: `c-${post.comments.length + 1}`,
    authorName,
    body,
    createdAt: new Date().toISOString(),
  });
  return post;
}

export function listNotifications(userId: string) {
  return notifications.filter((n) => n.userId === userId || n.userId === "demo-student");
}

export function markNotificationRead(id: string) {
  const item = notifications.find((n) => n.id === id);
  if (!item) return null;
  item.read = true;
  return item;
}

export function createModerationReport(
  reporterId: string,
  payload: Omit<ModerationReport, "id" | "reporterId" | "status">
) {
  const report: ModerationReport = {
    id: `rep-${reports.length + 1}`,
    reporterId,
    ...payload,
    status: "Open",
  };
  reports.unshift(report);
  return report;
}

export function listModerationReports() {
  return reports;
}

export function resolveModerationReport(id: string, status: "Resolved" | "Dismissed") {
  const report = reports.find((r) => r.id === id);
  if (!report) return null;
  report.status = status;
  return report;
}

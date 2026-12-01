import { FormEvent, useEffect, useState } from "react";
import { ThumbsUp } from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  createCommunityPost,
  fetchCommunityPosts,
  PostItem,
  upvoteCommunityPost,
} from "@/services/communityService";

export function CommunityPage() {
  const [posts, setPosts] = useState<PostItem[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState<"Q&A" | "Study Group" | "Project Showcase">("Q&A");

  const load = () => {
    fetchCommunityPosts().then(setPosts).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await createCommunityPost({ title, body, category });
      setTitle("");
      setBody("");
      load();
    } catch {
      // Backend offline fallback
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={18}
        badge="Student Community"
        title="Q&A Forums & Study Groups"
        description="Ask technical questions, share project showcases, and collaborate with peers."
      />

      <GlassCard>
        <form onSubmit={handleCreate} className="space-y-3">
          <div className="grid gap-3 md:grid-cols-3">
            <input
              required
              placeholder="Post title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="md:col-span-2 rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2 text-sm text-white"
            />
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as "Q&A" | "Study Group" | "Project Showcase")
              }
              className="rounded-xl border border-white/10 bg-[#06091A] px-3 py-2 text-sm text-white"
            >
              <option value="Q&A">Q&A</option>
              <option value="Study Group">Study Group</option>
              <option value="Project Showcase">Project Showcase</option>
            </select>
          </div>
          <textarea
            required
            rows={2}
            placeholder="Describe your question or discussion topic..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#06091A] p-3 text-sm text-white"
          />
          <button type="submit" className="neon-gradient-btn rounded-xl px-4 py-2 text-xs font-semibold">
            Publish Discussion
          </button>
        </form>
      </GlassCard>

      <div className="space-y-4">
        {posts.map((post) => (
          <GlassCard key={post.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <StatusBadge label={post.category} variant="blue" />
              <button
                type="button"
                onClick={async () => {
                  await upvoteCommunityPost(post.id);
                  load();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1 text-xs text-slate-300 hover:border-violet-500/50"
              >
                <ThumbsUp className="h-3.5 w-3.5" /> {post.upvotes}
              </button>
            </div>
            <h3 className="text-base font-bold text-white">{post.title}</h3>
            <p className="text-sm text-slate-300">{post.body}</p>
            <div className="text-xs text-slate-400">
              Posted by {post.authorName} • {post.comments.length} replies
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

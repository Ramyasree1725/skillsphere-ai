import { FormEvent, useState } from "react";
import { useSelector } from "react-redux";
import { GlassCard } from "@/components/common/GlassCard";
import { PageHeader } from "@/components/common/PageHeader";
import { apiClient } from "@/services/api";
import { RootState } from "@/store";

export function ProfileSettingsPage() {
  const user = useSelector((state: RootState) => state.auth.user);
  const [name, setName] = useState(user?.name || "SkillSphere Student");
  const [bio, setBio] = useState("Learning MERN, TypeScript, and Python AI.");
  const [githubUrl, setGithubUrl] = useState("https://github.com/Ramyasree1725");
  const [status, setStatus] = useState<string | null>(null);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.patch("/users/profile", { name, bio, githubUrl });
      setStatus("Profile saved to backend!");
    } catch {
      setStatus("Sign in with live backend on port 5000 to persist profile changes.");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={1}
        badge="Account & Profile"
        title="Profile & Account Settings"
        description="Manage your SkillSphere AI profile, bio, and external developer links."
      />
      <GlassCard>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs text-slate-300">Display Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-300">Bio</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#06091A] p-3 text-sm text-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-300">GitHub URL</label>
            <input
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2 text-sm text-white"
            />
          </div>
          <button type="submit" className="neon-gradient-btn rounded-xl px-5 py-2.5 text-sm font-semibold">
            Save Profile
          </button>
          {status && <p className="text-xs text-blue-300">{status}</p>}
        </form>
      </GlassCard>
    </div>
  );
}

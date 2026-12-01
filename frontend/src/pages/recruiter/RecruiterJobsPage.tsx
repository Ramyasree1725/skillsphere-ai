import { FormEvent, useState } from "react";
import { GlassCard } from "@/components/common/GlassCard";
import { PageHeader } from "@/components/common/PageHeader";
import { createJobPosting } from "@/services/opportunityService";

export function RecruiterJobsPage() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("Remote");
  const [description, setDescription] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await createJobPosting({
        title,
        company,
        location,
        category: "Full-Stack",
        skillsRequired: ["React", "TypeScript", "Node.js"],
        salaryRange: "Competitive",
        description,
      });
      setMsg(`Published "${title}" at ${company}!`);
      setTitle("");
      setDescription("");
    } catch {
      setMsg("Start backend on port 5000 to publish live job listings.");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={16}
        badge="Recruiter Studio"
        title="Publish Job Listing"
        description="Create new engineering job openings for SkillSphere AI graduates."
      />
      <GlassCard>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <input
              required
              placeholder="Role Title (e.g., MERN Developer)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2 text-sm text-white"
            />
            <input
              required
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2 text-sm text-white"
            />
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2 text-sm text-white"
            />
          </div>
          <textarea
            required
            rows={3}
            placeholder="Job description and responsibilities..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#06091A] p-3 text-sm text-white"
          />
          <button type="submit" className="neon-gradient-btn rounded-xl px-5 py-2.5 text-sm font-semibold">
            Publish Job
          </button>
          {msg && <p className="text-xs text-emerald-300">{msg}</p>}
        </form>
      </GlassCard>
    </div>
  );
}

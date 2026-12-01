import { useEffect, useState } from "react";
import { Award } from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  CertificateItem,
  fetchCertificates,
  issueCertificate,
} from "@/services/careerToolsService";

export function CertificatesPage() {
  const [certs, setCerts] = useState<CertificateItem[]>([]);
  const [recipientName, setRecipientName] = useState("Ramya Sri");
  const [courseTitle, setCourseTitle] = useState("Full-Stack MERN + TypeScript Mastery");

  useEffect(() => {
    fetchCertificates().then(setCerts).catch(() => {});
  }, []);

  const handleIssue = async () => {
    try {
      const created = await issueCertificate({ recipientName, courseTitle });
      setCerts((prev) => [created, ...prev]);
    } catch {
      // Backend offline fallback
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={15}
        badge="Certificates"
        title="Verifiable Completion Certificates"
        description="Earn unique certificate IDs with QR verification upon completing SkillSphere AI courses."
      />

      <GlassCard className="flex flex-wrap items-end gap-3">
        <div className="min-w-[200px] flex-1">
          <label className="mb-1 block text-xs text-slate-300">Recipient Name</label>
          <input
            value={recipientName}
            onChange={(e) => setRecipientName(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3 py-2 text-sm text-white"
          />
        </div>
        <div className="min-w-[240px] flex-1">
          <label className="mb-1 block text-xs text-slate-300">Completed Course</label>
          <input
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3 py-2 text-sm text-white"
          />
        </div>
        <button
          type="button"
          onClick={handleIssue}
          className="neon-gradient-btn rounded-xl px-5 py-2.5 text-sm font-semibold"
        >
          Issue Certificate
        </button>
      </GlassCard>

      <div className="grid gap-4 md:grid-cols-2">
        {certs.map((c) => (
          <GlassCard key={c.certificateId} className="space-y-2 border-violet-500/30">
            <div className="flex items-center justify-between">
              <Award className="h-6 w-6 text-violet-400" />
              <StatusBadge label={`ID: ${c.certificateId}`} variant="emerald" />
            </div>
            <h3 className="text-lg font-bold text-white">{c.courseTitle}</h3>
            <p className="text-sm text-slate-300">Awarded to {c.recipientName}</p>
            <p className="text-[11px] text-slate-400">{c.disclaimer}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

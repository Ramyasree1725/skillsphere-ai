import { useEffect, useState } from "react";
import { GlassCard } from "@/components/common/GlassCard";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { AuditLogItem, fetchAdminAuditLogs } from "@/services/adminAnalyticsService";

export function AdminPanelPage() {
  const [logs, setLogs] = useState<AuditLogItem[]>([]);

  useEffect(() => {
    fetchAdminAuditLogs().then(setLogs).catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={20}
        badge="Admin Governance"
        title="Moderation, Reports & Audit Logs"
        description="Inspect immutable administrative audit logs and oversee platform governance."
      />
      <GlassCard className="space-y-3">
        <div className="text-sm font-semibold text-white">Recent Audit Trail</div>
        {logs.length === 0 ? (
          <p className="text-xs text-slate-400">
            Start backend on port 5000 to view live administrative audit logs.
          </p>
        ) : (
          <div className="space-y-2">
            {logs.map((log) => (
              <div
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2.5 text-xs"
              >
                <div>
                  <span className="font-semibold text-blue-300">{log.action}</span> —{" "}
                  <span className="text-slate-300">{log.details}</span>
                </div>
                <StatusBadge label={log.actorRole} variant="violet" />
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}

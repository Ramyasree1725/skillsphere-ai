import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  fetchNotifications,
  markNotificationAsRead,
  NotificationItem,
} from "@/services/communityService";

export function NotificationsPage() {
  const [items, setItems] = useState<NotificationItem[]>([]);

  const load = () => {
    fetchNotifications().then(setItems).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={19}
        badge="Notifications"
        title="Activity & Real-Time Alerts"
        description="Track course updates, assignment reviews, interview reminders, and job alerts."
      />

      <div className="space-y-3">
        {items.map((n) => (
          <GlassCard key={n.id} className="flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Bell className="mt-0.5 h-5 w-5 text-violet-400" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white">{n.title}</span>
                  <StatusBadge label={n.read ? "Read" : "New"} variant={n.read ? "slate" : "emerald"} />
                </div>
                <p className="text-xs text-slate-400">{n.message}</p>
              </div>
            </div>
            {!n.read && (
              <button
                type="button"
                onClick={async () => {
                  await markNotificationAsRead(n.id);
                  load();
                }}
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-slate-200 hover:bg-white/10"
              >
                Mark Read
              </button>
            )}
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

import { NotificationItem } from "@/services/communityService";

export function countUnreadNotifications(items: NotificationItem[]): number {
  return items.filter((item) => !item.read).length;
}

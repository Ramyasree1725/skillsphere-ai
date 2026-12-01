export interface AuditEntry {
  id: string;
  actorId: string;
  actorRole: string;
  action: string;
  target: string;
  details: string;
  createdAt: string;
}

const auditTrail: AuditEntry[] = [
  {
    id: "audit-1",
    actorId: "system",
    actorRole: "admin",
    action: "PLATFORM_BOOT",
    target: "SkillSphere AI",
    details: "Initialized 20-module audit trail",
    createdAt: new Date().toISOString(),
  },
];

export function recordAuditEvent(entry: Omit<AuditEntry, "id" | "createdAt">): AuditEntry {
  const item: AuditEntry = {
    ...entry,
    id: `audit-${auditTrail.length + 1}`,
    createdAt: new Date().toISOString(),
  };
  auditTrail.unshift(item);
  return item;
}

export function listAuditEvents(): AuditEntry[] {
  return auditTrail.slice(0, 50);
}

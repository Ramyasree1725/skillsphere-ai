import { StatusBadge } from "./StatusBadge";

interface PageHeaderProps {
  moduleNumber?: number;
  badge: string;
  title: string;
  description: string;
}

export function PageHeader({
  moduleNumber,
  badge,
  title,
  description,
}: PageHeaderProps) {
  return (
    <div>
      <div className="flex items-center gap-2">
        {moduleNumber && (
          <StatusBadge label={`Module ${moduleNumber}`} variant="blue" />
        )}
        <StatusBadge label={badge} variant="violet" />
      </div>
      <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">{title}</h1>
      <p className="mt-1 text-sm text-slate-400">{description}</p>
    </div>
  );
}

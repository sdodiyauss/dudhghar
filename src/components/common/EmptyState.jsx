import Link from 'next/link';
import { Milk } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Milk,
  title = 'Nothing here yet',
  description = 'Looks a little empty right now.',
  actionLabel,
  actionHref,
  onAction,
}) {
  return (
    <div className="dg-card text-center py-5 px-4 mx-auto" style={{ maxWidth: 520 }}>
      <div className="dg-icon-circle mx-auto mb-3" style={{ width: 64, height: 64, borderRadius: 20 }}>
        <Icon size={28} />
      </div>
      <h3 className="h4 mb-2">{title}</h3>
      <p className="text-muted mb-4">{description}</p>
      {actionLabel && actionHref && (
        <Link href={actionHref} className="dg-btn dg-btn-primary">
          {actionLabel}
        </Link>
      )}
      {actionLabel && !actionHref && onAction && (
        <button type="button" onClick={onAction} className="dg-btn dg-btn-primary">
          {actionLabel}
        </button>
      )}
    </div>
  );
}

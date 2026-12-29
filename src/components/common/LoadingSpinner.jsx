export default function LoadingSpinner({ label = 'Loading fresh goodness...' }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5 text-center">
      <div className="dg-spinner mb-3" role="status" aria-label={label} />
      <p className="text-muted small mb-0">{label}</p>
    </div>
  );
}

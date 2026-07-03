export default function NotFound({ message, onRetry }) {
  return (
    <div className="error-state">
      <p className="error-state__title">Something went wrong</p>
      <p className="error-state__body">{message || "We couldn't reach the server."}</p>
      {onRetry && (
        <button className="btn btn--primary" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

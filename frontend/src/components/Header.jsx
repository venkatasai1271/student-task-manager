export default function Header({ onAddClick, pendingCount }) {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <span className="app-header__mark" aria-hidden="true">
          ✎
        </span>
        <div>
          <h1 className="app-header__title">Coursework</h1>
          <p className="app-header__subtitle">
            {pendingCount === 0
              ? "Everything's done — nice work."
              : `${pendingCount} task${pendingCount === 1 ? "" : "s"} still open`}
          </p>
        </div>
      </div>
      <button className="btn btn--primary" onClick={onAddClick}>
        + New task
      </button>
    </header>
  );
}

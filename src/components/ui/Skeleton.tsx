export function SkeletonFeed() {
  return (
    <div className="stack">
      {Array.from({ length: 3 }, (_, index) => (
        <div className="panel skeleton-card" key={index}>
          <div className="skeleton-row">
            <span className="skeleton-dot" />
            <span className="skeleton-line wide" />
          </div>
          <span className="skeleton-line" />
          <span className="skeleton-line short" />
          <span className="skeleton-media" />
        </div>
      ))}
    </div>
  );
}

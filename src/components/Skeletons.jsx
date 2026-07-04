function SkeletonBlock({ className = "" }) {
  return <div className={`skeleton ${className}`.trim()} aria-hidden="true" />;
}

function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid-4 catalog-grid">
      {Array.from({ length: count }).map((_, index) => (
        <article key={`product-skeleton-${index}`} className="product-card best-card skeleton-card">
          <SkeletonBlock className="skeleton-image" />
          <div className="card-body">
            <SkeletonBlock className="skeleton-line skeleton-line-sm" />
            <SkeletonBlock className="skeleton-line" />
            <SkeletonBlock className="skeleton-line" />
            <SkeletonBlock className="skeleton-line skeleton-line-sm" />
          </div>
        </article>
      ))}
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="detail-layout">
      <div className="detail-gallery">
        <SkeletonBlock className="detail-media skeleton-media" />
        <div className="detail-thumbs">
          <SkeletonBlock className="skeleton-thumb" />
          <SkeletonBlock className="skeleton-thumb" />
          <SkeletonBlock className="skeleton-thumb" />
          <SkeletonBlock className="skeleton-thumb" />
        </div>
      </div>
      <article className="detail-panel">
        <SkeletonBlock className="skeleton-line skeleton-line-sm" />
        <SkeletonBlock className="skeleton-line" />
        <SkeletonBlock className="skeleton-line" />
        <SkeletonBlock className="skeleton-line skeleton-line-md" />
        <SkeletonBlock className="skeleton-line skeleton-line-sm" />
      </article>
    </div>
  );
}

function TableSkeleton({ rows = 5 }) {
  return (
    <article className="card">
      <div className="skeleton-table">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div key={`table-skeleton-${rowIndex}`} className="skeleton-table-row">
            <SkeletonBlock className="skeleton-line skeleton-line-sm" />
            <SkeletonBlock className="skeleton-line skeleton-line-sm" />
            <SkeletonBlock className="skeleton-line skeleton-line-sm" />
            <SkeletonBlock className="skeleton-line skeleton-line-sm" />
          </div>
        ))}
      </div>
    </article>
  );
}

function PanelSkeleton({ blocks = 3 }) {
  return (
    <article className="card">
      <div className="skeleton-stack">
        {Array.from({ length: blocks }).map((_, index) => (
          <SkeletonBlock key={`panel-skeleton-${index}`} className="skeleton-line" />
        ))}
      </div>
    </article>
  );
}

export { SkeletonBlock, ProductGridSkeleton, DetailSkeleton, TableSkeleton, PanelSkeleton };

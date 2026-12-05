export default function Loading() {
  return (
    <main className="page-loading" aria-busy="true">
      <p className="eyebrow">Getting the field collection ready</p>
      <h1 className="page-loading__title">A moment, then we&apos;re off.</h1>
      <div className="page-loading__grid" aria-hidden="true">
        {Array.from({ length: 4 }, (_, index) => (
          <div className="page-loading__card" key={index}>
            <div className="page-loading__art" />
            <div className="page-loading__line" />
            <div className="page-loading__line page-loading__line--short" />
          </div>
        ))}
      </div>
      <p className="visually-hidden" role="status">
        Loading the collection
      </p>
    </main>
  );
}

const CatalogHeader = ({ eyebrow, title, description, meta, actions }) => {
  return (
    <section className="surface-card px-6 py-8 md:px-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="section-heading mt-3">{title}</h1>
          <p className="mt-3 max-w-2xl text-slate-500">{description}</p>
        </div>

        {meta ? (
          <div className="rounded-3xl bg-slate-50 px-5 py-4 text-sm text-slate-500">{meta}</div>
        ) : null}
      </div>

      {actions ? <div className="mt-6 flex flex-wrap gap-3">{actions}</div> : null}
    </section>
  );
};

export default CatalogHeader;

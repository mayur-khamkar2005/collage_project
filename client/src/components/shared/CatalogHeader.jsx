const CatalogHeader = ({ eyebrow, title, description, meta, actions }) => {
  return (
    <section className="surface-card overflow-hidden px-6 py-8 md:px-8">
      <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-primary-100/60 blur-3xl" />
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="section-heading mt-3">{title}</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-500">{description}</p>
        </div>

        {meta ? <div className="meta-card">{meta}</div> : null}
      </div>

      {actions ? <div className="mt-6 flex flex-wrap gap-3">{actions}</div> : null}
    </section>
  );
};

export default CatalogHeader;

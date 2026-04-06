const PaginationControls = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex flex-wrap justify-center gap-3">
      {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          className={`flex h-12 min-w-12 items-center justify-center rounded-full px-4 text-sm font-semibold transition ${
            currentPage === page
              ? 'bg-slate-950 text-white'
              : 'border border-slate-200 bg-white text-slate-600 hover:border-primary-200 hover:text-primary-700'
          }`}
        >
          {page}
        </button>
      ))}
    </div>
  );
};

export default PaginationControls;

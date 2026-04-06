const LoadingSpinner = ({ size = 'md', message = 'Loading...' }) => {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-12 w-12',
    lg: 'h-16 w-16'
  };

  return (
    <div className="flex flex-col items-center justify-center gap-5 p-10 text-center">
      <div className="relative flex items-center justify-center">
        <div className="absolute h-20 w-20 rounded-full bg-primary-100/70 blur-xl" />
        <div
          className={`${sizeClasses[size]} animate-spin rounded-full border-4 border-slate-200/90 border-r-sky-400 border-t-primary-600`}
        ></div>
      </div>
      {message ? <p className="text-sm font-medium tracking-wide text-slate-500">{message}</p> : null}
    </div>
  );
};

export default LoadingSpinner;

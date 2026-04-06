const LoadingSpinner = ({ size = 'md', message = 'Loading...' }) => {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-12 w-12',
    lg: 'h-16 w-16'
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
      <div
        className={`${sizeClasses[size]} animate-spin rounded-full border-4 border-slate-200 border-t-primary-600`}
      ></div>
      {message ? <p className="text-sm font-medium text-slate-500">{message}</p> : null}
    </div>
  );
};

export default LoadingSpinner;

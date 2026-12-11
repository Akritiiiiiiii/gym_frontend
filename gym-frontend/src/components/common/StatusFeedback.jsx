export function LoadingState({ message = 'Loading...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="border border-outline rounded-sm bg-surface p-gutter-xl text-center font-body text-body-md text-on-surface-variant"
    >
      {message}
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong.', onRetry }) {
  return (
    <div
      role="alert"
      className="border border-error rounded-sm bg-error-container text-on-error-container p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
    >
      <p className="font-body text-body-sm">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="px-gutter-md py-gutter-xs border border-on-error-container rounded-sm font-label text-label-md w-fit"
        >
          Retry
        </button>
      )}
    </div>
  );
}

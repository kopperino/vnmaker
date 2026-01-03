import { FancyButton } from './FancyButton';

interface ErrorDisplayProps {
  error: string;
  onRetry: () => void;
}

export function ErrorDisplay({ error, onRetry }: ErrorDisplayProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="max-w-md w-full">
        <div className="bg-red-900/20 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-red-700/50">
          {/* Error icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8 text-red-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>

          {/* Error message */}
          <h2 className="text-2xl font-bold text-white text-center mb-4">
            Oops! Something went wrong
          </h2>
          <p className="text-gray-300 text-center mb-6">
            {error}
          </p>

          {/* Action buttons */}
          <div className="space-y-3">
            <FancyButton
              onClick={onRetry}
              fullWidth
              size="lg"
              variant="primary"
              ariaLabel="Retry story generation"
            >
              🔄 Try Again
            </FancyButton>
          </div>

          {/* Help text */}
          <div className="mt-6 text-sm text-gray-400 text-center space-y-1">
            <p>If the problem persists, please check:</p>
            <ul className="list-disc list-inside text-left ml-4 mt-2 space-y-1">
              <li>Your internet connection</li>
              <li>The server is running (check console)</li>
              <li>Your API key is configured</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

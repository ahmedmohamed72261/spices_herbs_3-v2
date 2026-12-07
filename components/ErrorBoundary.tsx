import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Page error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F6F4EC] dark:bg-[#07100A] px-6">
          <div className="text-center max-w-md p-8 rounded-3xl bg-white dark:bg-[#0F1C14] border border-[#11693A]/15 shadow-xl">
            <h1 className="font-['Outfit'] text-3xl font-bold text-[#09331C] dark:text-white mb-4">
              Something went wrong
            </h1>
            <p className="text-[#526256] dark:text-neutral-400 mb-8 leading-relaxed text-sm">
              An unexpected error occurred. Please try refreshing the page.
            </p>
            <button
              onClick={() => {
                this.setState({ hasError: false, error: null });
                window.location.reload();
              }}
              className="px-6 py-3 bg-[#11693A] hover:bg-[#094524] text-white font-bold rounded-full transition-colors text-sm"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
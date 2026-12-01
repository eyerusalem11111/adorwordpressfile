import React, { ErrorInfo, ReactNode } from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallbackMode?: 'fullscreen' | 'inline';
}

interface State {
  hasError: boolean;
  error: Error | null;
  recoveryKey: number;
  autoRecoverAttempts: number;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      recoveryKey: 0,
      autoRecoverAttempts: 0,
    };
  }

  public static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    const msg = String(error?.message || '');
    const isTransientDomOrChunkError =
      msg.includes('removeChild') ||
      msg.includes('insertBefore') ||
      msg.includes('appendChild') ||
      msg.includes('NotFoundError') ||
      msg.includes('dynamically imported module') ||
      msg.includes('Loading chunk');

    if (isTransientDomOrChunkError && this.state.autoRecoverAttempts < 5) {
      // Automatically self-heal transient DOM reconciliation desync without crashing into an error card
      requestAnimationFrame(() => {
        this.setState((prev) => ({
          hasError: false,
          error: null,
          recoveryKey: prev.recoveryKey + 1,
          autoRecoverAttempts: prev.autoRecoverAttempts + 1,
        }));
      });
      return;
    }

    console.warn('[ErrorBoundary] Caught boundary error:', error, errorInfo);
  }

  private handleReset = () => {
    try {
      if (typeof window !== 'undefined') {
        sessionStorage.removeItem('ador_transient_error');
      }
    } catch {
      // Ignore storage error
    }
    this.setState((prev) => ({
      hasError: false,
      error: null,
      recoveryKey: prev.recoveryKey + 1,
      autoRecoverAttempts: 0,
    }));
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallbackMode === 'inline') {
        return (
          <div className="my-4 p-4 rounded-2xl bg-[#004AAD] text-white border-2 border-white flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0 text-white" />
              <span>View refreshed to maintain synchronization.</span>
            </div>
            <button
              type="button"
              onClick={this.handleReset}
              className="px-3 py-1.5 rounded-xl bg-white text-[#004AAD] font-extrabold text-xs border border-[#004AAD] cursor-pointer"
            >
              <span>Continue</span>
            </button>
          </div>
        );
      }

      return (
        <div className="min-h-screen bg-[#004AAD] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#004AAD] border-2 border-white rounded-3xl p-8 shadow-2xl text-center space-y-5 text-white">
            <div className="w-16 h-16 rounded-2xl bg-[#004AAD] text-white flex items-center justify-center mx-auto border border-white">
              <AlertTriangle className="w-8 h-8 text-white" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-white"><span>Application Notice</span></h2>
              <p className="text-sm text-white">
                <span>The view encountered a temporary synchronization state. Click below to continue seamlessly without losing your work.</span>
              </p>
            </div>
            <button
              type="button"
              onClick={this.handleReset}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-[#004AAD] font-bold shadow-lg transition-all cursor-pointer border-2 border-white"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Continue to Application</span>
            </button>
          </div>
        </div>
      );
    }

    return <React.Fragment key={`eb-root-${this.state.recoveryKey}`}>{this.props.children}</React.Fragment>;
  }
}

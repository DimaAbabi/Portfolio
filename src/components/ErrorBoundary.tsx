import { Component, type ErrorInfo, type ReactNode } from 'react';

/**
 * Safety net: if anything inside (e.g. the model viewer) throws while rendering, React would otherwise
 * unmount the whole app and leave a blank/black page. Instead we log the error and call `onError`
 * (the modal closes) — the rest of the site keeps working.
 */
type Props = { children: ReactNode; onError?: () => void; /** change this to re-arm after a failure */ resetKey?: unknown };

export default class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidUpdate(prev: Props) {
    if (this.state.failed && prev.resetKey !== this.props.resetKey) this.setState({ failed: false });
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary] Recovered from render error:', error, info.componentStack);
    this.props.onError?.();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

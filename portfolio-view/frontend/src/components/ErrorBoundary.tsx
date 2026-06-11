import React from 'react';

interface Props { children: React.ReactNode; }
interface State { hasError: boolean; error: string }

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: '' };
  }
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error: error.message };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ color: 'white', padding: '2rem', background: '#060612', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>
          <h2 style={{ color: '#f43f5e' }}>Something went wrong</h2>
          <pre style={{ color: '#a5b4fc', marginTop: '1rem', fontSize: '0.8rem' }}>{this.state.error}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;

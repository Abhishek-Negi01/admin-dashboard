import { Component } from "react";
import { Button } from "@/components/common/Button";

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // In a real app this would report to an error-tracking service.
    console.error("ErrorBoundary caught an error:", error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[50vh] flex-col items-center justify-center px-6 text-center">
          <h2 className="text-lg font-semibold text-ink dark:text-dark-ink">
            Something broke on this page
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-ink-soft dark:text-dark-ink-soft">
            {this.state.error?.message ||
              "An unexpected error occurred while rendering this view."}
          </p>
          <div className="mt-5 flex gap-3">
            <Button variant="secondary" onClick={this.handleReset}>
              Try again
            </Button>
            <Button onClick={() => window.location.assign("/")}>
              Go to homepage
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

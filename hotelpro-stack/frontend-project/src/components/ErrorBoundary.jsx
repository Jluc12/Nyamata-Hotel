import { Component } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "./ui.jsx";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="grid min-h-screen place-items-center bg-cream-50 p-8 text-center">
          <div className="max-w-md">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-red-100 text-red-600">
              <AlertTriangle className="h-8 w-8" />
            </div>
            <h1 className="mt-6 font-display text-2xl font-semibold text-teal-900">Something went wrong</h1>
            <p className="mt-2 text-sm text-teal-800/70">{this.state.error.message}</p>
            <Button className="mt-6" onClick={() => window.location.reload()}>Reload page</Button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

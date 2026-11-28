import { Component } from "react";
import type { ReactNode } from "react";

export default class PageBoundary extends Component<
  { children: ReactNode; page: string },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidUpdate(previous: { page: string }) {
    if (this.state.failed && previous.page !== this.props.page)
      this.setState({ failed: false });
  }

  render() {
    if (this.state.failed)
      return (
        <section className="panel" role="alert">
          <h2>This view could not be opened</h2>
          <p>
            Export a backup to preserve this session, then reload to try again.
            You can also open another view from the navigation.
          </p>
          <button
            className="button secondary"
            onClick={() => window.location.reload()}
          >
            Reload Soapbook
          </button>
        </section>
      );
    return this.props.children;
  }
}

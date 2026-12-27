import { Component, type ReactNode } from 'react'

type Props = { path: string; fallback: ReactNode; children: ReactNode }

// Shows `fallback` in place of a page that broke, instead of a blank screen. Opening another page clears it.
export default class ErrorBoundary extends Component<Props, { broken: boolean; path: string }> {
  state = { broken: false, path: this.props.path }

  static getDerivedStateFromError() {
    return { broken: true }
  }

  static getDerivedStateFromProps({ path }: Props, state: { path: string }) {
    return path === state.path ? null : { broken: false, path }
  }

  render() {
    return this.state.broken ? this.props.fallback : this.props.children
  }
}

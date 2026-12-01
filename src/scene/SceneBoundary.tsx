import { Component, type ReactNode } from 'react';
import type { ActiveRoomId } from '../content/rooms';
import { CanvasFallback } from './CanvasFallback';

interface SceneBoundaryProps {
  activeRoom: ActiveRoomId;
  children: ReactNode;
}

/** Catches dynamic-import, world, and Canvas render failures; DOM fallback stays visible. */
export class SceneBoundary extends Component<SceneBoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  componentDidCatch(error: Error): void {
    console.error('[AFTERWORLD] 3D scene failed; showing the static atmosphere.', error);
  }

  render() {
    if (this.state.failed) {
      return <CanvasFallback activeRoom={this.props.activeRoom} />;
    }
    return this.props.children;
  }
}

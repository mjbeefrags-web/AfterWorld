import { useCallback, useEffect, useRef, useState } from 'react';
import { AmbientEngine } from './AmbientEngine';
import type { ActiveRoomId } from '../content/rooms';

export type SoundStatus = 'off' | 'starting' | 'playing' | 'muted' | 'paused' | 'error';

export function useAmbientAudio(activeRoom: ActiveRoomId) {
  const engineRef = useRef<AmbientEngine | null>(null);
  const [status, setStatus] = useState<SoundStatus>('off');
  const [volume, setVolumeState] = useState(0.35);
  const [muted, setMutedState] = useState(false);

  const ensureEngine = useCallback(() => {
    if (!engineRef.current) {
      engineRef.current = new AmbientEngine();
    }
    return engineRef.current;
  }, []);

  const start = useCallback(async () => {
    if (status === 'starting') return;
    setStatus('starting');
    try {
      const engine = ensureEngine();
      await engine.start();
      engine.setRoom(activeRoom);
      engine.setVolume(volume);
      engine.setMuted(false);
      setMutedState(false);
      setStatus('playing');
    } catch {
      setStatus('error');
    }
  }, [activeRoom, ensureEngine, status, volume]);

  const toggle = useCallback(async () => {
    if (status === 'starting') return;

    if (status === 'off' || status === 'error') {
      await start();
      return;
    }

    const engine = ensureEngine();

    if (status === 'paused') {
      try {
        await engine.resume();
        setStatus(muted ? 'muted' : 'playing');
      } catch {
        setStatus('error');
      }
      return;
    }

    if (status === 'playing') {
      engine.setMuted(true);
      setMutedState(true);
      setStatus('muted');
      return;
    }

    if (status === 'muted') {
      engine.setMuted(false);
      setMutedState(false);
      setStatus('playing');
    }
  }, [ensureEngine, muted, start, status]);

  const setVolume = useCallback((next: number) => {
    const clamped = Math.min(1, Math.max(0, next));
    setVolumeState(clamped);
    engineRef.current?.setVolume(clamped);
  }, []);

  const stop = useCallback(() => {
    engineRef.current?.stop();
    setStatus('off');
    setMutedState(false);
  }, []);

  useEffect(() => {
    engineRef.current?.setRoom(activeRoom);
  }, [activeRoom]);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden && (status === 'playing' || status === 'muted')) {
        engineRef.current?.pause();
        setStatus('paused');
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [status]);

  useEffect(() => {
    return () => {
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, []);

  return { status, volume, muted, start, toggle, setVolume, stop };
}

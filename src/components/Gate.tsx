interface GateProps {
  reducedMotion: boolean;
  onEnter: (withSound: boolean) => void;
  onSkip: () => void;
  onToggleReducedMotion: () => void;
}

export function Gate({ reducedMotion, onEnter, onSkip, onToggleReducedMotion }: GateProps) {
  return (
    <section className="gate" aria-labelledby="gate-title" tabIndex={-1}>
      <div className="gate__top">
        <span className="gate__eyebrow">A portfolio in four worlds</span>
        <span className="gate__edition">Prototype · 2026</span>
      </div>

      <div className="gate__center">
        <h1 id="gate-title" className="gate__title">
          AFTERWORLD
        </h1>
        <p className="gate__lede">
          Four projects. Four worlds. One continuous journey through sound, space, and scroll.
        </p>

        <div className="gate__choices" role="group" aria-label="Enter the experience">
          <button type="button" className="btn btn--primary" onClick={() => onEnter(true)}>
            Enter with sound
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => onEnter(false)}>
            Enter silently
          </button>
        </div>

        <div className="gate__options">
          <button
            type="button"
            className="text-btn"
            onClick={onToggleReducedMotion}
            aria-pressed={reducedMotion}
          >
            Reduce motion: {reducedMotion ? 'on' : 'off'}
          </button>
          <span aria-hidden="true">·</span>
          <button type="button" className="text-btn" onClick={onSkip}>
            Skip to project index
          </button>
        </div>
      </div>

      <div className="gate__footer">
        <p>
          Sound never starts until you choose it. This build uses a synthesized development ambience,
          not a commercial soundtrack.
        </p>
        <p className="gate__footer-note">
          Placeholder narratives. Real project content, links, and licensed music are pending.
        </p>
      </div>
    </section>
  );
}

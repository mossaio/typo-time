export default function Header({ edition, onRandom, onOpen }: { edition: string; onRandom: () => void; onOpen: () => void }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-20 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-6 pointer-events-none">
    <div className="flex items-center gap-3 pointer-events-auto">
      <span className="meta-label font-semibold" style={{ color: 'var(--fg)' }}>TYPO</span>
      <span className="meta-label hidden sm:inline">/</span>
      <span id="edition-label" className="meta-label hidden sm:inline">{edition}</span>
    </div>

    <div className="flex items-center gap-3 pointer-events-auto">
      <button
        id="btn-random-quick" onClick={onRandom}
        className="meta-label px-2.5 py-1.5 rounded-full border transition-colors hover:opacity-100 opacity-75"
        style={{ borderColor: 'var(--border)', color: 'var(--fg)' }}
        title="Random Composition (R)"
      >
        RANDOM
      </button>
      <button
        id="btn-open-controls" onClick={onOpen}
        className="meta-label px-3 py-1.5 rounded-full border transition-colors font-semibold"
        style={{ borderColor: 'var(--fg)', color: 'var(--fg)' }}
        title="Open Controls (C)"
      >
        CONTROLS
      </button>
    </div>
  </header>
  );
}

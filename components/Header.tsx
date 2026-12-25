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
        className="fab"
        title="Random Composition (R)"
      ><svg className="ico ico-spin" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.4-5.7M20 4v5h-5" /></svg><span>RANDOM</span></button>
      <button
        id="btn-open-controls" onClick={onOpen}
        className="fab fab-solid"
        title="Open Controls (C)"
      ><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h9m4 0h3M4 16h3m4 0h9" /><circle cx="15" cy="8" r="2" /><circle cx="9" cy="16" r="2" /></svg><span>CONTROLS</span></button>
    </div>
  </header>
  );
}

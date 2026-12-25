export default function Footer({ date, ampm, auto }: { date: string; ampm: string; auto: boolean }) {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-20 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-6 pointer-events-none">
    <div className="flex items-center gap-3">
      <span id="date-display" className="meta-label" style={{ color: 'var(--fg)' }}>{date}</span>
      {ampm && <span id="ampm-display" className="meta-label">{ampm}</span>}
    </div>
    <div className="flex items-center gap-4">
      <span id="auto-indicator" className={`meta-label items-center gap-1.5 ${auto ? 'inline-flex' : 'hidden'}`} style={{ color: 'var(--accent)' }}>
        <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }}></span>
        AUTO
      </span>
      <span className="meta-label hidden md:inline">R: RANDOM · C: CONTROLS · F: FULLSCREEN</span>
    </div>
  </footer>
  );
}

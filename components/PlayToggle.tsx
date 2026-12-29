export default function PlayToggle({ paused, onClick }: { paused: boolean; onClick: () => void }) {
  return (
    <button type="button" className="toggle" aria-label={paused ? 'Play animation' : 'Pause animation'} onClick={onClick}>
      <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
        <path d={paused ? 'M4 2.5v11l9-5.5z' : 'M4 3h3v10H4zM9 3h3v10H9z'} />
      </svg>
    </button>
  );
}

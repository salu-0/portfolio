/**
 * Developer-style backdrop: deep black + subtle mint grid + soft radial glow.
 */
export function AmbientBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 bg-black"
      aria-hidden
    >
      <div
        className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(0,255,153,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,153,0.12)_1px,transparent_1px)] [background-size:56px_56px]"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_-20%,rgba(0,255,153,0.055),transparent_55%)]" />
      <div className="absolute inset-0 bg-diagonal-mesh opacity-50" />
    </div>
  );
}

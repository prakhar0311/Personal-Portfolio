/**
 * CSS-only stand-in for the 3D scene: shown while three.js loads and on
 * devices without WebGL. Mirrors the scene's composition with gradient orbs.
 */
export function SceneFallback() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-1/2 size-[min(56vw,420px)] -translate-x-1/2 -translate-y-1/2">
        <div className="animate-float-slow absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,#c4b5fd_0%,#7c3aed_35%,#1e1b4b_75%)] opacity-80 shadow-[0_0_120px_var(--glow-purple)] dark:opacity-90" />
        <div className="absolute inset-[-22%] rounded-full border border-cyan/40 [transform:rotateX(70deg)]" />
      </div>
      <div className="animate-float-slow absolute right-[14%] top-[22%] size-16 rounded-2xl bg-gradient-to-br from-white/70 to-cyan/40 backdrop-blur [animation-delay:-3s]" />
      <div className="animate-float-slow absolute bottom-[22%] left-[14%] size-12 rounded-xl bg-gradient-to-br from-zinc-200 to-zinc-400 [animation-delay:-5s] dark:from-zinc-300 dark:to-zinc-600" />
      <div className="animate-float-slow absolute bottom-[28%] right-[22%] size-6 rounded-full bg-cyan shadow-[0_0_30px_var(--glow-cyan)] [animation-delay:-1s]" />
    </div>
  );
}

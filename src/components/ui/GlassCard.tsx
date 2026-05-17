export default function GlassCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-obsidianLight/40 backdrop-blur-md border border-goldPlated/50 p-6 shadow-2xl">
      <div className="absolute inset-0 bg-marble-texture opacity-10 mix-blend-overlay"></div>
      <div className="relative z-10 text-marbleWhite">{children}</div>
    </div>
  );
}

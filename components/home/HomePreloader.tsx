'use client';

interface HomePreloaderProps {
  visible: boolean;
}

export default function HomePreloader({ visible }: HomePreloaderProps) {
  return (
    <div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink transition-[opacity,visibility] duration-700 ease-out"
      style={{
        opacity: visible ? 1 : 0,
        visibility: visible ? 'visible' : 'hidden',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      <div className="animate-lux-fade text-center">
        <div
          className="font-home-display font-black leading-none tracking-tighter text-paper"
          style={{ fontSize: 'clamp(48px, 9vw, 120px)' }}
        >
          LUMINA
        </div>
        <div className="font-home-accent mt-4 text-lg italic text-muted">
          Elevated Living
        </div>
      </div>

      <div className="absolute bottom-16 left-1/2 flex w-56 -translate-x-1/2 flex-col items-center gap-4">
        <div className="relative h-px w-full overflow-hidden bg-white/15">
          <div className="animate-prog absolute left-0 top-0 h-full bg-paper" />
        </div>
        <div className="font-home-body text-[10px] tracking-[0.3em] text-white/35">© 2026 LUMINADECOR</div>
      </div>
    </div>
  );
}

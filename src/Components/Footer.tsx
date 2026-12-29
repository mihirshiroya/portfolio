export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-background pt-14 pb-20 text-center text-[min(12vw,5.75rem)] md:pt-20 md:pb-24">
      <h2 className="playfair bg-gradient-to-b from-foreground to-muted-foreground bg-clip-text text-[1em] font-bold leading-tight text-transparent">
        Mihir Shiroya
      </h2>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -mt-[0.45em] aspect-[2/1] w-[125%] -translate-x-1/2"
      >
        <div className="absolute inset-0 rounded-[50%] bg-linear-to-r from-red-500 from-45% to-blue-500 to-55% opacity-60 blur-[0.28em]" />
        <div className="absolute inset-0 rounded-[50%] border border-dashed border-divider bg-background" />
      </div>
    </footer>
  );
}

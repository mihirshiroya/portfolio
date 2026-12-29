export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-background pt-14 pb-20 text-center md:pt-20 md:pb-24">
      <h2 className="playfair bg-gradient-to-b from-foreground to-muted-foreground bg-clip-text text-[clamp(2rem,9vw,3.75rem)] font-bold leading-tight text-transparent">
        Mihir Shiroya
      </h2>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[70%] aspect-square rounded-full border border-dashed border-divider bg-background shadow-[0_-12px_44px_-12px_rgba(220,38,38,0.42)]"
      />
    </footer>
  );
}

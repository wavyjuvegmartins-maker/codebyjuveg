// The fedora from the hero, as a mark. Single colour (currentColor) so it works
// in the inverting header; the band is a lighter tint instead of the red used in
// the browser icon (src/app/icon.svg).
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden className={className}>
      <path d="M8.4 15.2C8.6 11.4 9.4 8.4 11 7.2c1.2-.9 2.6-.2 3.6.5.6.4 1.2.4 1.8 0 1.2-.8 2.6-1.6 3.9-.7 1.9 1.3 2.8 4.5 3.1 8.2Z" />
      <path opacity="0.45" d="M8.3 15.6h15.2l.2 2.6H8.1Z" />
      <path d="M1.8 19.3c1.5.2 2.6.3 6.3-.3 2.4-.3 5-.4 7.9-.4 3 0 5.6.1 8 .4 3.7.6 4.8.5 6.3.3-.4 2.9-5.6 5.3-14.3 5.3S2.2 22.2 1.8 19.3Z" />
    </svg>
  );
}

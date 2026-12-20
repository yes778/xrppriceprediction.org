export function MobileTradeBar({ href }: { href: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-[rgba(6,16,24,0.94)] p-3 backdrop-blur md:hidden">
      <a className="btn-gold w-full" href={href} target="_blank" rel="sponsored noopener noreferrer">
        Buy XRP now
      </a>
    </div>
  );
}

import Link from "next/link";
import { Button } from "./ui/Button";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/80 border-b border-border-subtle/50">
      <div className="max-w-[1200px] mx-auto px-12 h-[72px] flex items-center justify-between">
        {/* Left: Logo */}
        <Link href="/" className="flex flex-col gap-0.5 group">
          <span className="font-serif text-[22px] tracking-tight leading-none text-text-primary">
            Kraft<span className="text-accent-teal transition-colors group-hover:text-white">Hire.</span>
          </span>
          <span className="font-sans text-[11px] text-text-muted leading-none">
            From skill to success
          </span>
        </Link>

        {/* Center: Links */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { name: "Talent & Skills", href: "/talent" },
            { name: "Partners", href: "/partners" },
            { name: "Product", href: "/product" },
            { name: "Solutions", href: "/solutions" },
            { name: "Why us", href: "/why-us" },
          ].map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[13px] font-sans text-text-muted hover:text-white transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right: CTA */}
        <div className="flex items-center">
          <Button variant="white" href="/contact">
            Partner us
          </Button>
        </div>
      </div>
    </header>
  );
}

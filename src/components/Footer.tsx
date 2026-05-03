import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t border-border-subtle/50 bg-background pt-16 pb-12 mt-auto">
      <div className="max-w-[1200px] mx-auto px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left */}
        <div className="flex flex-col gap-1">
          <span className="font-serif text-[18px] tracking-tight text-text-primary">
            KraftHire.
          </span>
          <span className="text-text-subtle text-[13px]">
            From skill to success
          </span>
        </div>

        {/* Center */}
        <div className="flex justify-center">
          <nav className="flex items-center gap-6 flex-wrap justify-center">
            {[
              { name: "Talent & Skills", href: "/talent" },
              { name: "Partners", href: "/partners" },
              { name: "Solutions", href: "/solutions" },
              { name: "Why us", href: "/why-us" },
              { name: "Privacy", href: "/privacy" },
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
        </div>

        {/* Right */}
        <div className="flex md:justify-end items-center">
          <span className="text-[13px] text-text-subtle">
            &copy; 2025 KraftHire. India & Gulf.
          </span>
        </div>

      </div>
    </footer>
  );
}

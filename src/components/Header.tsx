import Link from "next/link";

const Header = () => {
  return (
    <header className="border-b border-warm-divider">
      <div className="max-w-4xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link
          href="/"
          className="font-[family-name:var(--font-playfair)] text-lg text-warm-body hover:text-warm-title transition-colors"
        >
          Allen&apos;s Blog
        </Link>
        <nav className="flex gap-6 text-sm font-[family-name:var(--font-geist-sans)]">
          <Link
            href="/about"
            className="text-warm-secondary hover:text-warm-body transition-colors"
          >
            About
          </Link>
          <Link
            href="/archives"
            className="text-warm-secondary hover:text-warm-body transition-colors"
          >
            Archives
          </Link>
          <Link
            href="/projects"
            className="text-warm-secondary hover:text-warm-body transition-colors"
          >
            Projects
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;

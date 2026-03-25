const Footer = () => {
  return (
    <footer className="border-t border-warm-divider mt-16 py-6 text-center text-warm-secondary text-sm">
      <div className="max-w-4xl mx-auto px-6">
        &copy; {new Date().getFullYear()} &mdash; Allen&apos;s Blog
      </div>
    </footer>
  );
};

export default Footer;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border mt-8 py-6">
      <div className="max-w-content mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-timestamp text-text-muted">
          <p>© {currentYear} AirlinerWatch. Aviation news aggregated from 50+ sources.</p>
          <div className="flex items-center gap-4">
            <a
              href="mailto:contact@airlinerwatch.com"
              className="hover:text-primary transition-colors"
            >
              Contact
            </a>
            <a
              href="/privacy"
              className="hover:text-primary transition-colors"
            >
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border-subtle py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Editorial statement */}
        <p className="font-heading text-xs text-muted uppercase tracking-widest text-center md:text-left">
          Designed with precision. Architected for scale.
        </p>

        {/* Info & Copyright */}
        <div className="flex flex-col md:items-end items-center gap-2">
          <div className="flex items-center space-x-6 text-[10px] uppercase tracking-[0.2em] text-muted">
            <a href="https://www.linkedin.com/in/dinesh-kaarthik-885015213" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              LinkedIn
            </a>
            <a href="https://github.com/dineshkaarthikmoode" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              GitHub
            </a>
            <a href="mailto:kaarthik9493@gmail.com" className="hover:text-foreground transition-colors">
              Email
            </a>
          </div>
          <p className="font-sans text-[10px] text-muted/60 mt-1">
            © 2026 Dinesh Kaarthik. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

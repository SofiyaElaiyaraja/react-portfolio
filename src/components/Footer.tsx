export default function Footer() {
  return (
    <footer className="footer-section" data-aos="fade-up">
      <div className="footer-content">
        <p>Built with React, TypeScript, and passion for modern web experiences.</p>
        <div className="footer-links">
          <a href="https://github.com/sofiyaelaiyaraja" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/sofiyaelaiyaraja" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="mailto:sofiya@example.com">Email</a>
        </div>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} Sofiya Elaiyaraja. All rights reserved.</p>
    </footer>
  );
}

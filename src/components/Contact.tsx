export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-header" data-aos="fade-up">
        <p className="section-subtitle">Get In Touch</p>
        <h2>Contact Me</h2>
      </div>

      <div className="contact-layout">
        <div className="contact-card" data-aos="fade-right">
          <h3>Let's build something together</h3>
          <p>
            I’m available for freelance projects, collaborations, and full-time
            roles. Reach out and let’s discuss your next product or idea.
          </p>

          <div className="contact-details">
            <a href="mailto:sofiya@example.com">sofiya@example.com</a>
            <a href="tel:+1234567890">+1 (234) 567-890</a>
            <a href="https://www.linkedin.com/in/sofiyaelaiyaraja" target="_blank" rel="noreferrer">
              linkedin.com/in/sofiyaelaiyaraja
            </a>
          </div>
        </div>

        <form className="contact-form" data-aos="fade-left" onSubmit={(e) => e.preventDefault()}>
          <label>
            Name
            <input type="text" placeholder="Your name" required />
          </label>
          <label>
            Email
            <input type="email" placeholder="Your email" required />
          </label>
          <label>
            Message
            <textarea placeholder="Tell me about your project" rows={6} required />
          </label>
          <button type="submit" className="primary-btn">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

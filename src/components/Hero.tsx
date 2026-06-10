import profileImage from "../assets/sofi.jpeg";

export default function Hero() {
    return (
        <section className="hero-section" id="home">
            <div
                className="hero-content"
                data-aos="fade-right">
                <p className="hero-greeting">Hello, I'm</p>

                <h1 className="hero-name">Sofiya Elaiyaraja</h1>

                <h2 className="hero-role">
                    React Native Developer | Full Stack Developer
                </h2>

                <p className="hero-description">
                    I build modern mobile and web applications using React,
                    React Native, Node.js, Express, and MongoDB.
                </p>

                <div
                    className="hero-buttons"
                    data-aos="zoom-in"
                    data-aos-delay="300"
                >
                    <button className="primary-btn">
                        Download Resume
                    </button>

                    <a href="#projects">
                        <button className="secondary-btn">
                            View Projects
                        </button>
                    </a>


                </div>
                <div className="social-links">
  <a
    href="https://github.com/sofiyaelaiyaraja"
    target="_blank"
    rel="noreferrer"
  >
    GitHub
  </a>

  <a
    href="https://www.linkedin.com/in/sofiyaelaiyaraja"
    target="_blank"
    rel="noreferrer"
  >
    LinkedIn
  </a>
</div>
            </div>

            <div
                className="hero-image-container"
                data-aos="fade-left"
            >
                <img
                    src={profileImage}
                    alt="Sofiya"
                    className="hero-image"
                />
            </div>
        </section>
    );
}
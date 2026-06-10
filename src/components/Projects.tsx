type ProjectMedia = {
  type: "image" | "video";
  src: string;
  alt: string;
};

type Project = {
  title: string;
  description: string;
  tech: string;
  liveUrl: string;
  repoUrl: string;
  media: ProjectMedia[];
};

const projects: Project[] = [
  {
    title: "DevConnect",
    description:
      "A developer collaboration platform with project showcases, issue tracking, and team networking.",
    tech: "React, Node.js, Express, MongoDB",
    liveUrl: "#",
    repoUrl: "#",
    media: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=1200&q=80",
        alt: "Dashboard screenshot",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
        alt: "Code collaboration screenshot",
      },
    ],
  },
  {
    title: "TaskFlow",
    description:
      "A productivity app for managing tasks with drag-and-drop workflows, reminders, and analytics.",
    tech: "React Native, TypeScript, Firebase",
    liveUrl: "#",
    repoUrl: "#",
    media: [
      {
        type: "video",
        src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        alt: "Mobile app walkthrough",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
        alt: "Task workflow screenshot",
      },
    ],
  },
  {
    title: "ShopEase",
    description:
      "An e-commerce storefront with user authentication, product filtering, and secure checkout.",
    tech: "React, Stripe, Node.js, PostgreSQL",
    liveUrl: "#",
    repoUrl: "#",
    media: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
        alt: "Product listing screenshot",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1512499617640-c2f99912fd2a?auto=format&fit=crop&w=1200&q=80",
        alt: "Checkout process screenshot",
      },
    ],
  },
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-header" data-aos="fade-up">
        <p className="section-subtitle">Featured Work</p>
        <h2>Projects</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title} data-aos="fade-up">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p className="project-tech">{project.tech}</p>

            <div className="project-media" aria-label={`${project.title} media preview`}>
              {project.media.map((item, index) => (
                <div className="media-card" key={`${project.title}-${index}`}>
                  {item.type === "image" ? (
                    <img src={item.src} alt={item.alt} />
                  ) : (
                    <video src={item.src} controls muted preload="metadata" />
                  )}
                </div>
              ))}
            </div>

            <div className="project-buttons">
              <a href={project.liveUrl} className="project-link" target="_blank" rel="noreferrer">
                Live Demo
              </a>
              <a href={project.repoUrl} className="project-link secondary" target="_blank" rel="noreferrer">
                View Code
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

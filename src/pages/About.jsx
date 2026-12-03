
function About() {
  return (
    <section className="wrap section about-page">
      <span className="section-label">A LITTLE ABOUT ME</span>

      <h1>
        More than just
        <br />
        writing code<span className="hero-dot">.</span>
      </h1>

      <div className="about-content">
        <div className="about-main">
          <h2>Who am I?</h2>
          <p>
            I'm Mukhammadamin Khakimov, a Computer Engineering
            student at Gachon University in South Korea.
          </p>
          <p>
            I'm passionate about building web applications,
            developing backend systems and exploring artificial
            intelligence. I enjoy learning new technologies
            and turning ideas into practical projects.
          </p>
          <p>
            Outside programming, I enjoy chess, football,
            gaming and travelling.
          </p>
        </div>

        <div className="about-details">
          <div>
            <span>01 / EDUCATION</span>
            <h3>Gachon University</h3>
            <p>Computer Engineering</p>
          </div>

          <div>
            <span>02 / INTERESTS</span>
            <h3>Technology & Creativity</h3>
            <p>Web · Backend · AI</p>
          </div>

          <div>
            <span>03 / MINDSET</span>
            <h3>Always Improving</h3>
            <p>Learning through building</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

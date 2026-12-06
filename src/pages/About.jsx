import data from "../data";

const pad = (value) => (value < 10 ? `0${value}` : String(value));

function About() {
  const profile = data.profile;

  return (
    <section className="page">
      <div className="page-mast">
        <span>Index — 002</span>
        <span>Profile</span>
        <span>{profile.location}</span>
      </div>

      <div className="sheet-head">
        <span className="kicker">The profile sheet</span>
        <h1>
          A student,
          <br />a builder<em>.</em>
        </h1>
        <p>{profile.longBio}</p>
      </div>

      <div className="profile-grid">
        <figure className="plate">
          <img src={profile.photo} alt={`Portrait of ${profile.fullName}`} />
          <figcaption>
            <span>Plate 01</span>
            <span>{profile.location}</span>
          </figcaption>
        </figure>

        <div className="profile-body">
          <div className="data-list">
            <div className="data-row">
              <span className="k">Name</span>
              <span className="v">{profile.fullName}</span>
            </div>
            <div className="data-row">
              <span className="k">Student ID</span>
              <span className="v">{profile.studentId}</span>
            </div>
            <div className="data-row">
              <span className="k">University</span>
              <span className="v">{profile.university}</span>
            </div>
            <div className="data-row">
              <span className="k">Focus</span>
              <span className="v">{profile.focus.join(" · ")}</span>
            </div>
            <div className="data-row">
              <span className="k">Languages</span>
              <span className="v">{profile.languages.join(" · ")}</span>
            </div>
            <div className="data-row">
              <span className="k">Status</span>
              <span className="v">{profile.availability}</span>
            </div>
          </div>

          <div className="prose">
            <p>{profile.bio}</p>
            <p>
              I study at {profile.university} and spend the rest of my time
              rebuilding old exercises until they make sense. The projects on
              this site started as coursework; the archive is everything else
              that did not fit in a single week.
            </p>
          </div>
        </div>
      </div>

      <div className="about-cols">
        <section>
          <div className="col-head">
            <h2>Education</h2>
            <span className="count">{pad(data.education.length)} entries</span>
          </div>

          <div className="edu-list">
            {data.education.map((item) => (
              <div className="edu-item" key={item.place}>
                <span className="edu-period">{item.period}</span>
                <div className="edu-main">
                  <h3>{item.place}</h3>
                  <p className="detail">{item.detail}</p>
                  <p className="note">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="col-head">
            <h2>Toolkit</h2>
            <span className="count">{pad(data.skills.length)} groups</span>
          </div>

          <div className="skill-list">
            {data.skills.map((group) => (
              <div className="skill-item" key={group.group}>
                <span className="skill-icon">{group.icon}</span>
                <div>
                  <h3>{group.group}</h3>
                  <div className="skill-tags">
                    {group.items.map((item) => (
                      <span className="tag-pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="timeline">
        {data.timeline.map((item) => (
          <div className="tl-item" key={item.year}>
            <span className="tl-year">{item.year}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))}
      </div>

      <div className="principles">
        <div className="section-head">
          <div>
            <span className="kicker">How I work</span>
            <h2>
              Four rules<em>.</em>
            </h2>
          </div>
          <span className="side">
            Applied to every project
            <br />
            on this page
          </span>
        </div>

        <div className="principles-grid">
          {data.principles.map((item) => (
            <div className="principle" key={item.number}>
              <span className="num">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;

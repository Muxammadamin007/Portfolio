import { useState } from "react";
import data from "../data";

const EMPTY_FORM = { name: "", email: "", message: "" };

function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const profile = data.profile;

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setSent(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Write at least 10 characters.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    console.log("Contact form submitted:", {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim()
    });

    setForm(EMPTY_FORM);
    setSent(true);
  }

  return (
    <section className="page">
      <div className="page-mast">
        <span>Index — 004</span>
        <span>Correspondence</span>
        <span>{profile.location}</span>
      </div>

      <div className="sheet-head">
        <span className="kicker">Contact · open to internships</span>
        <h1>
          Say hello<em>.</em>
        </h1>
        <p>
          A controlled React form: every keystroke updates state, the submit
          handler validates and logs the result to the console.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-copy">
          <p className="lede">
            I am looking for an internship where I can keep building on the
            front end while learning more about the backend. If you have a
            project, a question or a correction, the form is the fastest way to
            reach me.
          </p>

          <div className="contact-list">
            <div className="contact-item">
              <span className="ci-k">Email</span>
              <a className="ci-v" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </div>
            <div className="contact-item">
              <span className="ci-k">GitHub</span>
              <a
                className="ci-v"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/Muxammadamin007
              </a>
            </div>
            <div className="contact-item">
              <span className="ci-k">Instagram</span>
              <a
                className="ci-v"
                href={profile.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                @khakmv_777
              </a>
            </div>
            <div className="contact-item">
              <span className="ci-k">University</span>
              <span className="ci-v">
                {profile.university} · {profile.location}
              </span>
            </div>
            <div className="contact-item">
              <span className="ci-k">From</span>
              <span className="ci-v">{profile.origin}</span>
            </div>
          </div>

          <span className="availability">{profile.availability}</span>
        </div>

        <form className="letter" onSubmit={handleSubmit} noValidate>
          <div className="letter-head">
            <span>New message</span>
            <span>Logs to console</span>
          </div>

          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              autoComplete="name"
            />
            {errors.name ? <span className="error">{errors.name}</span> : null}
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
            />
            {errors.email ? <span className="error">{errors.email}</span> : null}
          </div>

          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="What would you like to build together?"
            />
            {errors.message ? <span className="error">{errors.message}</span> : null}
          </div>

          <div className="letter-actions">
            <button type="submit" className="btn solid">
              Send message <span className="arrow">↗</span>
            </button>
            <span className="form-note">Controlled React form</span>
          </div>

          {sent ? (
            <div className="form-success" role="status">
              Message captured. Open the browser console to see the submitted
              values.
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}

export default Contact;

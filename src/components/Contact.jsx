import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, Send } from "lucide-react";
import Reveal from "./Reveal";

const Contact = () => {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus("");

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus("config");
      setLoading(false);
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", accessKey);
    formData.append("subject", "New message from your website");
    formData.append("from_name", "Your Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section contact-section section-anchor">
      <div className="contact-glow" aria-hidden="true" />
      <div className="site-container contact-grid">
        <Reveal className="contact-copy">
          <p className="eyebrow"><Mail size={15} /> Let&apos;s make it happen</p>
          <h2>Have an idea?<br /><span className="gradient-text">Let&apos;s build it.</span></h2>
          <p>
            Tell me a little about what you&apos;re working on. Share a question,
            a project idea, or the kind of website you have in mind.
          </p>
          <a href="#projects" className="contact-work-link">
            Browse selected work <ArrowUpRight size={16} />
          </a>
        </Reveal>

        <Reveal className="contact-form-reveal">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-heading">
              <span className="form-heading-icon"><Send size={17} /></span>
              <div><h3>Send a message</h3><p>I&apos;ll get back to you as soon as I can.</p></div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" type="text" name="name" autoComplete="name" placeholder="How should I address you?" required />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">A little about your project</label>
              <textarea id="contact-message" name="message" rows="4" placeholder="What are you looking to create?" required />
            </div>

            <button type="submit" className="button button-primary form-submit" disabled={loading}>
              {loading ? "Sending message..." : "Send message"}
              <ArrowUpRight size={17} />
            </button>

            <div className="form-status" aria-live="polite">
              {status === "success" && (
                <p className="status-success"><CheckCircle2 size={16} /> Message sent. Thanks for reaching out!</p>
              )}
              {status === "error" && (
                <p className="status-error">Something went wrong. Please try again in a little while.</p>
              )}
              {status === "config" && (
                <p className="status-config">
                  Contact form setup is missing. In Netlify, add
                  {" "}VITE_WEB3FORMS_ACCESS_KEY under Site configuration → Environment variables,
                  then trigger a new deploy. Your local .env file is not uploaded to Netlify.
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;

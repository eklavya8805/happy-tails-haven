"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function Contact() {
  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  
  // Interaction states
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const currentErrors: Record<string, string> = {};

    if (!name.trim()) {
      currentErrors.name = "Please enter your name.";
    }

    if (!email.trim()) {
      currentErrors.email = "Please enter your email address.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      currentErrors.email = "Please enter a valid email address.";
    }

    if (!message.trim()) {
      currentErrors.message = "Please write a message.";
    } else if (message.trim().length < 10) {
      currentErrors.message = "Message must be at least 10 characters.";
    }

    if (Object.keys(currentErrors).length > 0) {
      setErrors(currentErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setName("");
      setEmail("");
      setSubject("General Inquiry");
      setMessage("");
    }, 1200);
  };

  return (
    <div className={styles.contact}>
      {/* Header */}
      <section className={styles.headerSection}>
        <div className="container">
          <span className="badge badge-coral">Get in Touch</span>
          <h1 style={{ fontSize: "2.75rem", marginTop: "12px" }}>Contact Happy Tails Haven</h1>
          <p style={{ maxWidth: "600px", margin: "12px auto 0 auto", color: "var(--text-secondary)" }}>
            Have a question about adoption, volunteer programs, or partnering your shelter NGO with us? Send us a message and we'll reply shortly.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section">
        <div className={`container ${styles.contactGrid}`}>
          {/* Details Column */}
          <div className={styles.detailsCol}>
            <div className={styles.contactInfoCard}>
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="20" height="20">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <h4 className={styles.infoLabel}>Phone Line</h4>
                  <p className={styles.infoText}>(800) 555-TAIL (8245) <br /> Mon-Sat: 9:00 AM - 6:00 PM PST</p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="20" height="20">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <h4 className={styles.infoLabel}>Email Support</h4>
                  <p className={styles.infoText}>support@happytailshaven.org <br /> partners@happytailshaven.org</p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="20" height="20">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <h4 className={styles.infoLabel}>Main Operations</h4>
                  <p className={styles.infoText}>100 Pawprint Way, Suite 400 <br /> San Francisco, CA 94103</p>
                </div>
              </div>
            </div>

            {/* Map Mockup */}
            <div className={styles.mapCard}>
              <div className={styles.mapWrapper}>
                {/* Styled Vector Map Illustration */}
                <svg className={styles.mapSvg} viewBox="0 0 400 240" fill="none">
                  <rect width="400" height="240" fill="var(--bg-secondary)" />
                  {/* Rivers / Lakes */}
                  <path d="M 0,200 Q 150,180 200,100 T 400,80" stroke="#a5f3fc" strokeWidth="12" fill="none" opacity="0.6" />
                  {/* Grid Lines/Streets */}
                  <line x1="50" y1="0" x2="50" y2="240" stroke="var(--border-color)" strokeWidth="2" />
                  <line x1="120" y1="0" x2="120" y2="240" stroke="var(--border-color)" strokeWidth="2" />
                  <line x1="200" y1="0" x2="200" y2="240" stroke="var(--border-color)" strokeWidth="2" />
                  <line x1="300" y1="0" x2="300" y2="240" stroke="var(--border-color)" strokeWidth="2" />
                  <line x1="0" y1="60" x2="400" y2="60" stroke="var(--border-color)" strokeWidth="2" />
                  <line x1="0" y1="120" x2="400" y2="120" stroke="var(--border-color)" strokeWidth="2" />
                  <line x1="0" y1="170" x2="400" y2="170" stroke="var(--border-color)" strokeWidth="2" />
                  {/* Highway diagonal */}
                  <path d="M -20,20 L 420,220" stroke="var(--accent-secondary-light)" strokeWidth="6" opacity="0.4" />
                  {/* Green park shape */}
                  <rect x="70" y="20" width="80" height="70" rx="10" fill="#a7f3d0" opacity="0.4" />
                </svg>
                {/* Map Marker Pin */}
                <svg className={styles.mapMarker} viewBox="0 0 24 24" fill="currentColor" width="36" height="36">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className={styles.formCard}>
            {!success ? (
              <form onSubmit={handleSubmit}>
                <h3 className={styles.formTitle}>Send an Inquiry</h3>
                <p className={styles.formSubtitle}>We typically reply within 24 business hours.</p>

                <div className="form-group">
                  <label htmlFor="name" className="form-label">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    className="form-input"
                    placeholder="Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    className="form-input"
                    placeholder="jane@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">Topic / Subject</label>
                  <select
                    id="subject"
                    className="form-select"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Adoption Process">Adoption Process Questions</option>
                    <option value="NGO Partnering">Registering as a Shelter NGO</option>
                    <option value="Donations">Donation & Gift Questions</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message Details</label>
                  <textarea
                    id="message"
                    className="form-textarea"
                    rows={5}
                    placeholder="Type your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: "100%", marginTop: "10px" }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending message..." : "Send Message"}
                </button>
              </form>
            ) : (
              <div className={styles.successCard}>
                <div className={styles.successIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" width="36" height="36">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 style={{ fontSize: "1.5rem", fontFamily: "var(--font-display)" }}>
                  Message Sent!
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                  Thanks for reaching out! We've received your message and will review it shortly. 
                  A copy of your inquiry details has been sent to your email.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="btn btn-primary"
                  style={{ width: "100%", marginTop: "10px" }}
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

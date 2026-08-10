"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubsubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter an email address.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubsubscribed(true);
    setEmail("");
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        {/* Info Column */}
        <div className={styles.infoCol}>
          <Link href="/" className={styles.logo}>
            <svg
              className={styles.logoIcon}
              viewBox="0 0 24 24"
              fill="currentColor"
              width="28"
              height="28"
            >
              <path d="M12 14c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm-4.5-1c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm-11-4C5.17 9 4.5 8.33 4.5 7.5S5.17 6 6 6s1.5.67 1.5 1.5S6.83 9 6 9zm12 0c-.83 0-1.5-.67-1.5-1.5S17.17 6 18 6s1.5.67 1.5 1.5S18.83 9 18 9zm-6-6c.83 0 1.5.67 1.5 1.5S12.83 6 12 6s-1.5-.67-1.5-1.5S11.17 3 12 3z" />
            </svg>
            <span className={styles.logoText}>
              Happy Tails<span className={styles.logoHighlight}>Haven</span>
            </span>
          </Link>
          <p className={styles.description}>
            Connecting compassionate hearts with loving companion animals. We help facilitate safe, happy, and lifetime pet adoptions through partner NGOs across the nation.
          </p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialLink} aria-label="Facebook">
              Fb
            </a>
            <a href="#" className={styles.socialLink} aria-label="Instagram">
              Ig
            </a>
            <a href="#" className={styles.socialLink} aria-label="Twitter">
              Tw
            </a>
            <a href="#" className={styles.socialLink} aria-label="YouTube">
              Yt
            </a>
          </div>
        </div>

        {/* Links Column */}
        <div className={styles.linksCol}>
          <h4 className={styles.colTitle}>Quick Links</h4>
          <ul className={styles.linksList}>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/find-pets">Find Adoptable Pets</Link>
            </li>
            <li>
              <Link href="/about">Our Story</Link>
            </li>
            <li>
              <Link href="/ngos">Partner NGOs</Link>
            </li>
            <li>
              <Link href="/blog">Pet Care Blog</Link>
            </li>
          </ul>
        </div>

        {/* Support Column */}
        <div className={styles.linksCol}>
          <h4 className={styles.colTitle}>Support</h4>
          <ul className={styles.linksList}>
            <li>
              <Link href="/faqs">FAQs</Link>
            </li>
            <li>
              <Link href="/contact">Contact Us</Link>
            </li>
            <li>
              <Link href="/apply">Adoption Application</Link>
            </li>
            <li>
              <Link href="/ngos">Donate to NGO</Link>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className={styles.newsletterCol}>
          <h4 className={styles.colTitle}>Stay Updated</h4>
          <p className={styles.newsletterText}>
            Join our newsletter list to receive weekly updates on new pets, happy adoption stories, and pet care tips.
          </p>
          {!subscribed ? (
            <form onSubmit={handleSubscribe} className={styles.newsletterForm}>
              <div className={styles.formInputWrapper}>
                <input
                  type="email"
                  placeholder="Your email address"
                  className={`${styles.newsletterInput} form-input`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {error && <span className={styles.errorText}>{error}</span>}
              </div>
              <button type="submit" className="btn btn-primary" style={{ padding: "10px 20px" }}>
                Subscribe
              </button>
            </form>
          ) : (
            <div className={styles.subscribedBox}>
              <svg
                className={styles.successIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                width="24"
                height="24"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Thank you! You have subscribed.</span>
            </div>
          )}
        </div>
      </div>
      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomBarContent}`}>
          <p>© {new Date().getFullYear()} Happy Tails Haven. All rights reserved.</p>
          <p>Made with ❤ for pets everywhere.</p>
        </div>
      </div>
    </footer>
  );
}

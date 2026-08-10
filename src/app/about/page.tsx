import React from "react";
import styles from "./page.module.css";
import Link from "next/link";

export default function About() {
  const values = [
    {
      title: "Compassion First",
      description: "We are driven by a deep love for all animals and a commitment to their safety and welfare.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="24" height="24">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      ),
    },
    {
      title: "Full Transparency",
      description: "We provide complete medical, behavioral, and background histories for all adoptable animals.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="24" height="24">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      ),
    },
    {
      title: "NGO Collaboration",
      description: "We partner directly with certified non-profits to support shelter budgets and rescue efforts.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="24" height="24">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      title: "Lifelong Care",
      description: "Our relationship doesn't end at adoption. We provide guides, resources, and expert tips.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="24" height="24">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
  ];

  const team = [
    {
      name: "Olivia Martinez",
      role: "Co-Founder & Executive Director",
      initials: "OM",
      bio: "Olivia is a former shelter director with 12 years of experience in animal welfare. She founded Happy Tails Haven to streamline the adoption process and support local shelters. She shares her home with three rescue dogs.",
    },
    {
      name: "Marcus Chen",
      role: "Head of Rescue Partnerships",
      initials: "MC",
      bio: "Marcus coordinates with certified animal shelter NGOs nationwide. He manages onboarding, medical verification, and helps shelters list adoptable pets. He is the proud owner of two older tabby cats.",
    },
    {
      name: "Sophia Patel",
      role: "Community Manager & Trainer",
      initials: "SP",
      bio: "Sophia is an expert animal behaviorist who conducts pre-adoption matches and helps new dog parents settle their companions. She leads educational workshops and writes for our pet care blog.",
    },
  ];

  return (
    <div className={styles.about}>
      {/* Header */}
      <section className={styles.headerSection}>
        <div className="container">
          <span className="badge badge-coral">Our Mission</span>
          <h1 className={styles.title}>Happy Tails Haven</h1>
          <p className={styles.paragraph} style={{ maxWidth: "600px", margin: "16px auto 0 auto", color: "var(--text-secondary)" }}>
            Building a bridges of compassion between local animal rescues and families ready to offer loving, forever homes.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section">
        <div className={`container ${styles.storySection}`}>
          <div className={styles.storyContent}>
            <span className={styles.paragraph} style={{ fontWeight: 600, color: "var(--accent-primary)", letterSpacing: "0.05em", textTransform: "uppercase" }}>
              How It Started
            </span>
            <h2 className={styles.title} style={{ fontSize: "2.2rem", marginTop: 0 }}>
              Connecting Hearts & Paws
            </h2>
            <p className={styles.paragraph}>
              Founded in 2021, Happy Tails Haven arose from a simple realization: local animal shelters (NGOs) perform heroic work daily but often lack the digital reach to match their adoptable residents with families.
            </p>
            <p className={styles.paragraph}>
              We set out to create a clean, modern, and centralized portal where prospective adopters can browse pet details, run geographical searches, and apply safely. By partnering directly with shelters, we ensure every listed animal receives verified medical documentation, vaccination validation, and transparent care profiles.
            </p>
            <div style={{ marginTop: "12px" }}>
              <Link href="/find-pets" className="btn btn-primary">
                Browse Adoptable Pets
              </Link>
            </div>
          </div>
          <div className={styles.storyImageWrapper}>
            {/* Custom styled paw silhouette SVG graphic */}
            <svg
              className={styles.storyIllustration}
              viewBox="0 0 200 200"
              fill="currentColor"
              color="var(--accent-primary)"
            >
              <path d="M100 70c-25 0-45 20-45 45v30c0 10 8 18 18 18h54c10 0 18-8 18-18v-30c0-25-20-45-45-45zm-45-5c-7 0-12-5-12-12s5-12 12-12 12 5 12 12-5 12-12 12zm90 0c-7 0-12-5-12-12s5-12 12-12 12 5 12 12-5 12-12 12zm-65-35c-7 0-12-5-12-12s5-12 12-12 12 5 12 12-5 12-12 12zm40 0c-7 0-12-5-12-12s5-12 12-12 12 5 12 12-5 12-12 12z" />
            </svg>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className={`${styles.valuesSection} section`}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "50px" }}>
            <span style={{ fontWeight: 600, color: "var(--text-muted)", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Our Framework
            </span>
            <h2 style={{ fontSize: "2.2rem", marginTop: "8px" }}>Core Values We Live By</h2>
          </div>
          <div className={styles.valuesGrid}>
            {values.map((value, i) => (
              <div key={i} className={styles.valueCard}>
                <div className={styles.valueIcon}>{value.icon}</div>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueDescription}>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "50px" }}>
            <span style={{ fontWeight: 600, color: "var(--text-muted)", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Behind the Scenes
            </span>
            <h2 style={{ fontSize: "2.2rem", marginTop: "8px" }}>Meet Our Team</h2>
          </div>
          <div className={styles.teamGrid}>
            {team.map((member, i) => (
              <div key={i} className={styles.teamCard}>
                <div className={styles.avatarWrapper}>
                  <div className={styles.avatarCircle}>{member.initials}</div>
                </div>
                <div className={styles.teamInfo}>
                  <h3 className={styles.teamName}>{member.name}</h3>
                  <span className={styles.teamRole}>{member.role}</span>
                  <p className={styles.teamBio}>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

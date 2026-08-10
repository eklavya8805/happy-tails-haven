"use client";

import { useState } from "react";
import styles from "./page.module.css";
import { blogPosts, BlogPost } from "@/data/blog";

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const categories = ["All", "Preparation", "Training", "Health"];

  const filteredPosts =
    activeCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  const closeReader = () => {
    setSelectedPost(null);
  };

  // Helper to draw blog illustration SVGs based on category
  const renderCategoryIllustration = (category: string, color: string) => {
    switch (category) {
      case "Preparation":
        return (
          <svg viewBox="0 0 100 100" width="80" height="80" fill="none" stroke={color} strokeWidth="4">
            <rect x="25" y="20" width="50" height="60" rx="5" />
            <line x1="35" y1="35" x2="65" y2="35" />
            <line x1="35" y1="50" x2="65" y2="50" />
            <line x1="35" y1="65" x2="55" y2="65" />
            <circle cx="75" cy="75" r="10" fill={color} stroke="none" />
          </svg>
        );
      case "Training":
        return (
          <svg viewBox="0 0 100 100" width="80" height="80" fill="none" stroke={color} strokeWidth="4">
            <circle cx="50" cy="50" r="30" />
            <circle cx="50" cy="50" r="15" fill={color} stroke="none" />
            <path d="M50 10v10M50 80v10M10 50h10M80 50h10" strokeLinecap="round" />
          </svg>
        );
      case "Health":
        return (
          <svg viewBox="0 0 100 100" width="80" height="80" fill="none" stroke={color} strokeWidth="4">
            <path d="M50 20v60M20 50h60" strokeWidth="8" strokeLinecap="round" />
            <circle cx="50" cy="50" r="40" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 100 100" width="80" height="80" fill="none" stroke={color} strokeWidth="4">
            <path d="M30 50h40M50 30v40" />
          </svg>
        );
    }
  };

  return (
    <div className={styles.blog}>
      {/* Header */}
      <section className={styles.headerSection}>
        <div className="container">
          <span className="badge badge-coral">Pet caring guides</span>
          <h1 className={styles.title}>Happy Tails Care Blog</h1>
          <p style={{ maxWidth: "600px", margin: "12px auto 0 auto", color: "var(--text-secondary)" }}>
            Learn how to welcome your pet, interpret behavioral cues, and feeds them a healthy diet with articles written by veterinary professionals.
          </p>

          {/* Category Filter buttons */}
          <div className={styles.categoryRow}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`${styles.categoryBtn} ${
                  activeCategory === cat ? styles.categoryBtnActive : ""
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid listing */}
      <section className="section">
        <div className={`container ${styles.blogGrid}`}>
          {filteredPosts.map((post) => (
            <div key={post.id} className={styles.postCard} onClick={() => setSelectedPost(post)}>
              <div
                className={styles.cardHeaderImage}
                style={{ backgroundColor: `${post.colorTheme}44` }}
              >
                <span className={`${styles.categoryBadge} badge badge-gray`}>{post.category}</span>
                {renderCategoryIllustration(post.category, post.colorTheme.replace("44", ""))}
              </div>
              <div className={styles.cardContent}>
                <div className={styles.metaRow}>
                  <span>By {post.author.split(",")[0]}</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className={styles.postTitle}>{post.title}</h3>
                <p className={styles.postExcerpt}>{post.excerpt}</p>
                <button className={styles.readMoreBtn}>
                  Read Article <span>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Full Article Reader Modal Overlay */}
      {selectedPost && (
        <div className="modal-overlay" onClick={closeReader}>
          <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalCloseBtn} onClick={closeReader} aria-label="Close article">
              ✕
            </button>

            <div
              className={styles.modalHero}
              style={{ backgroundColor: `${selectedPost.colorTheme}55` }}
            >
              {renderCategoryIllustration(selectedPost.category, selectedPost.colorTheme)}
            </div>

            <div className={styles.modalMainContent}>
              <div className={styles.modalMeta}>
                <span className="badge badge-coral">{selectedPost.category}</span>
                <span>•</span>
                <span>{selectedPost.date}</span>
                <span>•</span>
                <span>{selectedPost.readTime}</span>
              </div>

              <h2 className={styles.modalTitle}>{selectedPost.title}</h2>

              {/* Author profile */}
              <div className={styles.modalAuthor}>
                <div className={styles.authorIcon}>
                  {selectedPost.author
                    .split(" ")
                    .filter((n) => !n.includes("Dr."))
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <div className={styles.authorName}>{selectedPost.author}</div>
                  <div className={styles.authorTitle}>Pet Care Specialist & Contributor</div>
                </div>
              </div>

              {/* Body */}
              <div
                className={styles.articleBody}
                dangerouslySetInnerHTML={{ __html: selectedPost.content }}
              ></div>

              <div style={{ marginTop: "40px", borderTop: "1px solid var(--border-color)", paddingTop: "24px", textAlign: "center" }}>
                <button onClick={closeReader} className="btn btn-primary" style={{ padding: "12px 36px" }}>
                  Finish Reading
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

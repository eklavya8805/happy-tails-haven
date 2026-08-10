"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on navigate
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Find Pets", path: "/find-pets" },
    { name: "About Us", path: "/about" },
    { name: "NGOs", path: "/ngos" },
    { name: "Blog", path: "/blog" },
    { name: "FAQs", path: "/faqs" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""} glass`}>
      <div className={`container ${styles.navbarContainer}`}>
        <Link href="/" className={styles.logo}>
          <svg
            className={styles.logoIcon}
            viewBox="0 0 24 24"
            fill="currentColor"
            width="32"
            height="32"
          >
            <path d="M12 14c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm-4.5-1c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm-11-4C5.17 9 4.5 8.33 4.5 7.5S5.17 6 6 6s1.5.67 1.5 1.5S6.83 9 6 9zm12 0c-.83 0-1.5-.67-1.5-1.5S17.17 6 18 6s1.5.67 1.5 1.5S18.83 9 18 9zm-6-6c.83 0 1.5.67 1.5 1.5S12.83 6 12 6s-1.5-.67-1.5-1.5S11.17 3 12 3z" />
          </svg>
          <span className={styles.logoText}>
            Happy Tails<span className={styles.logoHighlight}>Haven</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className={styles.navDesktop}>
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`${styles.navLink} ${isActive ? styles.active : ""}`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link href="/apply" className="btn btn-primary" style={{ padding: "8px 20px" }}>
            Adopt Now
          </Link>
        </nav>

        {/* Mobile menu trigger */}
        <button
          className={`${styles.mobileToggle} ${isOpen ? styles.open : ""}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Navigation"
        >
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
        </button>

        {/* Mobile drawer menu */}
        <div className={`${styles.mobileDrawer} ${isOpen ? styles.drawerOpen : ""} glass`}>
          <nav className={styles.navMobile}>
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`${styles.mobileNavLink} ${isActive ? styles.mobileActive : ""}`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link href="/apply" className="btn btn-primary" style={{ marginTop: "16px", width: "100%" }}>
              Adopt Now
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import { pets } from "@/data/pets";
import { ngos } from "@/data/ngos";
import PetIllustration from "@/components/PetIllustration";

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Filter 3 available pets to feature
  const featuredPets = pets.filter((pet) => pet.status === "Available").slice(0, 3);

  const testimonials = [
    {
      quote: "Adopting Bella has changed our lives! The team at Happy Tails Haven was so helpful, and the application process was transparent and supportive. We highly recommend adopting!",
      author: "Sarah & David M.",
      pet: "Bella (Golden Retriever)",
    },
    {
      quote: "Milo is the perfect addition to my apartment. He's curious, affectionate, and fits right in. The NGO partner provided all medical history, which made it so easy.",
      author: "James L.",
      pet: "Milo (Tabby Cat)",
    },
    {
      quote: "We were looking for a companion for our son, and Oliver the rabbit has been amazing. He's gentle, clean, and has a wonderful personality. Adoption is the best choice!",
      author: "The Rodriguez Family",
      pet: "Oliver (Holland Lop Rabbit)",
    },
  ];

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className={styles.home}>
      {/* 1. Hero Section */}
      <section className={`${styles.hero} container`}>
        <div className={styles.heroContent}>
          <span className={`${styles.heroTag} badge badge-coral`}>Adopt, Don't Shop</span>
          <h1 className={styles.heroTitle}>
            Find Your Perfect <br />
            <span className={styles.heroHighlight}>Furry Companion</span>
          </h1>
          <p className={styles.heroDescription}>
            Every pet deserves a loving home. We partner with top local animal rescue NGOs to connect healthy, vaccinated pets with compassionate owners like you.
          </p>
          <div className={styles.heroButtons}>
            <Link href="/find-pets" className="btn btn-primary">
              Browse Pets
            </Link>
            <Link href="/about" className="btn btn-outline">
              Learn More
            </Link>
          </div>
        </div>
        <div className={styles.heroImageContainer}>
          <div className={styles.heroIllustration}>
            <PetIllustration type="hero" />
          </div>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className={styles.statsSection}>
        <div className={`container ${styles.statsGrid}`}>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>3,500+</span>
            <span className={styles.statLabel}>Happy Adoptions</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>15+</span>
            <span className={styles.statLabel}>Rescue NGO Partners</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>99%</span>
            <span className={styles.statLabel}>Success Rate</span>
          </div>
        </div>
      </section>

      {/* 3. Featured Pets Section */}
      <section className={`${styles.featuredSection} section`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Meet Our Residents</span>
            <h2 className={styles.sectionTitle}>Featured Pets Ready for Homes</h2>
          </div>
          <div className="cards-grid">
            {featuredPets.map((pet) => (
              <div key={pet.id} className={styles.petCard}>
                <div className={styles.cardImageWrapper}>
                  <PetIllustration type={pet.type} color={pet.colorTheme} className={styles.cardSvg} />
                  <span className={`${styles.genderBadge} badge badge-gray`}>
                    {pet.gender}
                  </span>
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.cardHeader}>
                    <div>
                      <h3 className={styles.petName}>{pet.name}</h3>
                      <p className={styles.petBreed}>{pet.breed}</p>
                    </div>
                    <span className="badge badge-coral">{pet.age}</span>
                  </div>
                  <div className={styles.tagsRow}>
                    {pet.vaccinated && <span className="badge badge-green" style={{ fontSize: "0.75rem" }}>Vaccinated</span>}
                    {pet.trained && <span className="badge badge-green" style={{ fontSize: "0.75rem" }}>Trained</span>}
                    {pet.friendly && <span className="badge badge-green" style={{ fontSize: "0.75rem" }}>Friendly</span>}
                  </div>
                  <div className={styles.petLocation}>
                    <svg
                      className={styles.locationIcon}
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      width="16"
                      height="16"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    <span>
                      {pet.location.city}, {pet.location.zipcode}
                    </span>
                  </div>
                  <Link href={`/find-pets?id=${pet.id}`} className="btn btn-secondary" style={{ width: "100%" }}>
                    Meet {pet.name}
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link href="/find-pets" className="btn btn-outline">
              View All Adoptable Pets
            </Link>
          </div>
        </div>
      </section>

      {/* 4. How It Works Section */}
      <section className={`${styles.howSection} section`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Simple Process</span>
            <h2 className={styles.sectionTitle}>How Pet Adoption Works</h2>
          </div>
          <div className={styles.stepsGrid}>
            <div className={styles.stepCard}>
              <span className={styles.stepNumber}>1</span>
              <h3 className={styles.stepTitle}>Browse & Filter</h3>
              <p className={styles.stepDescription}>
                Search our catalog by animal type, location, zip code, and radius to find your matching companion pet.
              </p>
            </div>
            <div className={styles.stepCard}>
              <span className={styles.stepNumber}>2</span>
              <h3 className={styles.stepTitle}>Submit Application</h3>
              <p className={styles.stepDescription}>
                Fill out our detailed adoption form with your personal background, housing environment, and experience.
              </p>
            </div>
            <div className={styles.stepCard}>
              <span className={styles.stepNumber}>3</span>
              <h3 className={styles.stepTitle}>Meet & Greet</h3>
              <p className={styles.stepDescription}>
                Connect with the shelter NGO to meet your pet, verify safety details, and finalize the adoption contract.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testimonial Slider Section */}
      <section className={`${styles.testimonialSection} section`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Happy Endings</span>
            <h2 className={styles.sectionTitle}>Adopter Testimonials</h2>
          </div>
          <div className={styles.sliderContainer}>
            <button
              className={`${styles.sliderButton} ${styles.prevButton}`}
              onClick={handlePrevTestimonial}
              aria-label="Previous Testimonial"
            >
              ←
            </button>
            <div className={styles.testimonialCard}>
              <span className={styles.quoteIcon} style={{ fontSize: "64px", lineHeight: 0 }}>“</span>
              <p className={styles.quoteText}>
                {testimonials[activeTestimonial].quote}
              </p>
              <div className={styles.adopterInfo}>
                <h4 className={styles.adopterName}>{testimonials[activeTestimonial].author}</h4>
                <p className={styles.adoptedPet}>Adopted {testimonials[activeTestimonial].pet}</p>
              </div>
            </div>
            <button
              className={`${styles.sliderButton} ${styles.nextButton}`}
              onClick={handleNextTestimonial}
              aria-label="Next Testimonial"
            >
              →
            </button>
            <div className={styles.dotsRow}>
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`${styles.dot} ${index === activeTestimonial ? styles.dotActive : ""}`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Call to Action Section */}
      <section className={`${styles.ctaSection} section`}>
        <div className={`container ${styles.ctaContent}`}>
          <h2 className={styles.sectionTitle} style={{ color: "var(--accent-primary)" }}>
            Make a Lifesaving Difference
          </h2>
          <p className={styles.heroDescription} style={{ textAlign: "center" }}>
            Whether you want to open your home to a new pet, make a critical donation to our partner NGOs, or volunteer your time—every bit of support counts.
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/find-pets" className="btn btn-primary">
              Adopt a Pet
            </Link>
            <Link href="/ngos" className="btn btn-yellow">
              Support NGOs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

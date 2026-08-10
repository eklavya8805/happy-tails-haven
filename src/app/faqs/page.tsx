"use client";

import { useState } from "react";
import styles from "./page.module.css";
import Link from "next/link";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQs() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "What are the basic requirements to adopt a pet?",
      answer: "Adopters must be at least 21 years old, have a government-issued photo ID, and provide proof of residence. If you rent your home, we require landlord consent and verification of pet policies (such as size or breed restrictions). Most importantly, you must show you can provide a stable, safe, and loving environment for the pet.",
    },
    {
      question: "How much does the pet adoption process cost?",
      answer: "Happy Tails Haven is a free platform connecting you with rescues. However, our partner NGOs and shelters charge a local adoption fee (usually ranging from $50 to $250). This fee does not generate profit—it directly covers the cost of veterinary check-ups, vaccines, deworming, spaying or neutering, microchipping, and daily food/shelter care.",
    },
    {
      question: "Can I meet the pet before completing the adoption?",
      answer: "Absolutely! In fact, we require it. Once your initial adoption application is pre-screened and approved, we will coordinate with the partner shelter to schedule a 'Meet & Greet'. This allows you, your family, and any existing dogs to interact with the pet in a safe, controlled environment to ensure it's a perfect match.",
    },
    {
      question: "How long does it take for my application to be approved?",
      answer: "The screening process generally takes between 3 to 7 business days. This timeframe allows NGO volunteers to review your answers, contact your landlord (if applicable), speak to your vet reference, and call you for a brief chat. We appreciate your patience as we ensure the long-term safety of the animals.",
    },
    {
      question: "Are the adoptable pets healthy and vaccinated?",
      answer: "Yes, all pets listed on Happy Tails Haven are managed by certified NGOs who prepare them for adoption. This includes a health check, age-appropriate vaccinations (Rabies, DHPP for dogs; FVRCP for cats), spay/neuter surgery, and microchipping. Any known chronic medical conditions will be clearly disclosed on their profile.",
    },
    {
      question: "What happens if the adoption doesn't work out?",
      answer: "We understand that sometimes, despite everyone's best efforts, a pet might not integrate well into your home. Our partner NGOs have a safety net policy: if the adoption doesn't work out within the first 30 days (or even later), you must return the pet to the managing NGO. Under no circumstances should the pet be surrendered to a public shelter or rehomed independently.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className={styles.faqs}>
      {/* Header */}
      <section className={styles.headerSection}>
        <div className="container">
          <span className="badge badge-coral">Common Questions</span>
          <h1 className={styles.title}>Frequently Asked Questions</h1>
          <p style={{ maxWidth: "600px", margin: "12px auto 0 auto", color: "var(--text-secondary)" }}>
            Got questions? We have answers. Learn more about our requirements, fees, matching consultations, and return policies.
          </p>
        </div>
      </section>

      {/* Accordions */}
      <section className="section">
        <div className={`container ${styles.faqsContainer}`}>
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className={`${styles.faqItem} ${isOpen ? styles.faqItemActive : ""}`}
              >
                <button
                  className={styles.faqHeader}
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <span className={`${styles.faqIcon} ${isOpen ? styles.faqIconRotated : ""}`}>
                    +
                  </span>
                </button>
                <div
                  className={`${styles.faqBody} ${isOpen ? styles.faqBodyExpanded : ""}`}
                >
                  <p className={styles.faqAnswer}>{faq.answer}</p>
                </div>
              </div>
            );
          })}

          {/* Call to action */}
          <div className={styles.ctaBox}>
            <h3 style={{ fontSize: "1.4rem", fontFamily: "var(--font-display)" }}>
              Still have questions about adoption?
            </h3>
            <p style={{ color: "var(--text-secondary)", maxWidth: "500px", fontSize: "0.95rem" }}>
              Our support team is here to help! Get in touch with us directly, and we will clarify any questions regarding NGO partnerships or applications.
            </p>
            <div style={{ display: "flex", gap: "12px" }}>
              <Link href="/contact" className="btn btn-primary">
                Contact Our Support
              </Link>
              <Link href="/find-pets" className="btn btn-outline">
                Find Pets
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

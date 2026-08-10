"use client";

import { useState } from "react";
import styles from "./page.module.css";
import { ngos as initialNgos, NGO } from "@/data/ngos";

export default function NGOs() {
  const [ngosList, setNgosList] = useState<NGO[]>(initialNgos);
  const [activeNgo, setActiveNgo] = useState<NGO | null>(null);

  // Form states
  const [amountType, setAmountType] = useState<"preset" | "custom">("preset");
  const [presetAmount, setPresetAmount] = useState<number>(25);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successDonated, setSuccessDonated] = useState<number | null>(null);

  const openDonationModal = (ngo: NGO) => {
    setActiveNgo(ngo);
    setPresetAmount(25);
    setCustomAmount("");
    setAmountType("preset");
    setDonorName("");
    setDonorEmail("");
    setErrors({});
    setSuccessDonated(null);
  };

  const closeDonationModal = () => {
    setActiveNgo(null);
  };

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    const currentErrors: Record<string, string> = {};

    let donationValue = 0;
    if (amountType === "preset") {
      donationValue = presetAmount;
    } else {
      const parsed = parseFloat(customAmount);
      if (isNaN(parsed) || parsed <= 0) {
        currentErrors.amount = "Please enter a valid donation amount.";
      } else {
        donationValue = parsed;
      }
    }

    if (!donorName.trim()) {
      currentErrors.name = "Please enter your name.";
    }

    if (!donorEmail.trim()) {
      currentErrors.email = "Please enter your email.";
    } else if (!/\S+@\S+\.\S+/.test(donorEmail)) {
      currentErrors.email = "Please enter a valid email.";
    }

    if (Object.keys(currentErrors).length > 0) {
      setErrors(currentErrors);
      return;
    }

    // Success! Update NGO list
    if (activeNgo) {
      const updatedList = ngosList.map((ngo) => {
        if (ngo.id === activeNgo.id) {
          return {
            ...ngo,
            donationRaised: ngo.donationRaised + donationValue,
          };
        }
        return ngo;
      });

      setNgosList(updatedList);
      setSuccessDonated(donationValue);
    }
  };

  return (
    <div className={styles.ngos}>
      {/* Header */}
      <section className={styles.headerSection}>
        <div className="container">
          <span className="badge badge-coral">Partner Networks</span>
          <h1 className={styles.title}>Rescue NGOs & Shelters</h1>
          <p style={{ maxWidth: "600px", margin: "12px auto 0 auto", color: "var(--text-secondary)" }}>
            We work hand-in-hand with verified non-profit shelters. Read their stories, view adoption stats, and make direct simulated donations to support their rescue efforts.
          </p>
        </div>
      </section>

      {/* Grid listing */}
      <section className="section">
        <div className={`container ${styles.ngosGrid}`}>
          {ngosList.map((ngo) => {
            const pct = Math.min(Math.round((ngo.donationRaised / ngo.donationTarget) * 100), 100);
            return (
              <div key={ngo.id} className={styles.ngoCard}>
                <div className={styles.ngoHeader}>
                  <div>
                    <h2 className={styles.ngoName}>{ngo.name}</h2>
                    <span className={styles.ngoLocation}>📍 {ngo.location}</span>
                  </div>
                  <span className="badge badge-coral" style={{ textTransform: "uppercase", fontSize: "0.75rem", fontWeight: 700 }}>
                    Verified Partner
                  </span>
                </div>

                <p style={{ fontSize: "0.95rem", lineHeight: 1.6 }}>{ngo.description}</p>
                <div className={styles.ngoMission}>“{ngo.mission}”</div>

                {/* Rescue Stats */}
                <div className={styles.statsRow}>
                  <div>
                    <div className={styles.statNumber}>{ngo.stats.animalsRescued}</div>
                    <div className={styles.statLabel}>Rescued</div>
                  </div>
                  <div>
                    <div className={styles.statNumber}>{ngo.stats.adoptionsCompleted}</div>
                    <div className={styles.statLabel}>Adopted</div>
                  </div>
                  <div>
                    <div className={styles.statNumber}>{ngo.stats.activeVolunteers}</div>
                    <div className={styles.statLabel}>Volunteers</div>
                  </div>
                </div>

                {/* Progress Bar for donations */}
                <div className={styles.progressContainer}>
                  <div className={styles.progressLabelRow}>
                    <span>Fundraising Progress ({pct}%)</span>
                    <span>
                      ${ngo.donationRaised.toLocaleString()} / ${ngo.donationTarget.toLocaleString()}
                    </span>
                  </div>
                  <div className={styles.progressBarTrack}>
                    <div className={styles.progressBarFill} style={{ width: `${pct}%` }}></div>
                  </div>
                </div>

                {/* Support buttons */}
                <div style={{ display: "flex", gap: "12px", marginTop: "10px" }}>
                  <a
                    href="/find-pets"
                    className="btn btn-outline"
                    style={{ flex: 1, padding: "10px 0", textAlign: "center" }}
                  >
                    View Pets
                  </a>
                  <button
                    onClick={() => openDonationModal(ngo)}
                    className="btn btn-yellow"
                    style={{ flex: 1.2, padding: "10px 0" }}
                  >
                    Support Shelter
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Donation Simulator Modal */}
      {activeNgo && (
        <div className="modal-overlay" onClick={closeDonationModal}>
          <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeButton} onClick={closeDonationModal} aria-label="Close modal">
              ✕
            </button>

            {!successDonated ? (
              <form onSubmit={handleDonate} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <div>
                  <h3 style={{ fontSize: "1.5rem", fontFamily: "var(--font-display)", marginBottom: "4px" }}>
                    Support {activeNgo.name}
                  </h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                    100% of simulated funds go directly toward animal feed, veterinary surgeries, and rescue logistics.
                  </p>
                </div>

                {/* Amount type selectors */}
                <div className="form-group">
                  <label className="form-label">Donation Amount ($)</label>
                  <div className={styles.amountGrid}>
                    {[10, 25, 50, 100].map((val) => (
                      <button
                        key={val}
                        type="button"
                        className={`${styles.amountButton} ${
                          amountType === "preset" && presetAmount === val ? styles.amountButtonActive : ""
                        }`}
                        onClick={() => {
                          setAmountType("preset");
                          setPresetAmount(val);
                        }}
                      >
                        ${val}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Amount Selector */}
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer", fontSize: "0.95rem", fontWeight: 600 }}>
                    <input
                      type="radio"
                      checked={amountType === "custom"}
                      onChange={() => setAmountType("custom")}
                    />
                    <span>Custom Amount:</span>
                  </label>
                  <input
                    type="number"
                    className="form-input"
                    style={{ flex: 1, padding: "8px 12px" }}
                    placeholder="Enter amount"
                    disabled={amountType !== "custom"}
                    value={customAmount}
                    onChange={(e) => {
                      setAmountType("custom");
                      setCustomAmount(e.target.value);
                    }}
                  />
                </div>
                {errors.amount && <span className="form-error">{errors.amount}</span>}

                {/* Donor details */}
                <div className="form-group">
                  <label htmlFor="donor-name" className="form-label">Full Name</label>
                  <input
                    type="text"
                    id="donor-name"
                    className="form-input"
                    placeholder="Jane Doe"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="donor-email" className="form-label">Email Address</label>
                  <input
                    type="email"
                    id="donor-email"
                    className="form-input"
                    placeholder="jane@example.com"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                {/* Payment method */}
                <div className="form-group">
                  <label htmlFor="payment" className="form-label">Simulated Payment Method</label>
                  <select
                    id="payment"
                    className="form-select"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    <option value="card">💳 Mock Credit/Debit Card</option>
                    <option value="paypal">📱 Mock PayPal Integration</option>
                    <option value="transfer">🏦 Mock Bank Transfer</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-yellow" style={{ width: "100%", marginTop: "10px" }}>
                  Submit Simulated Donation
                </button>
              </form>
            ) : (
              <div className={styles.successBox}>
                <svg
                  className={styles.successHeart}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  width="64"
                  height="64"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <h3 style={{ fontSize: "1.6rem", fontFamily: "var(--font-display)" }}>
                  Thank you, {donorName}!
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                  Your simulated donation of <strong>${successDonated}</strong> was processed successfully. 
                  We've sent a mock confirmation receipt to <strong>{donorEmail}</strong>. 
                  The NGO's fundraising tracker has been updated.
                </p>
                <button onClick={closeDonationModal} className="btn btn-primary" style={{ width: "100%", marginTop: "10px" }}>
                  Return to Shelters
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

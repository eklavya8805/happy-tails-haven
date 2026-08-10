"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import styles from "./page.module.css";
import Link from "next/link";

function ApplyFormContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Selected pet from URL query parameters
  const [petId, setPetId] = useState<string | null>(null);
  const [petName, setPetName] = useState<string | null>(null);

  // Stepper state
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState("");

  // Form Fields State
  // Step 1: Personal Info
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zipcode, setZipcode] = useState("");

  // Step 2: Housing & Household
  const [houseType, setHouseType] = useState("House");
  const [ownsHome, setOwnsHome] = useState("own");
  const [landlordApproval, setLandlordApproval] = useState("yes");
  const [hasYard, setHasYard] = useState("yes");
  const [yardFenced, setYardFenced] = useState("yes");
  const [adultsCount, setAdultsCount] = useState("1");
  const [childrenCount, setChildrenCount] = useState("0");

  // Step 3: Experience & Care
  const [ownedBefore, setOwnedBefore] = useState("yes");
  const [hasOtherPets, setHasOtherPets] = useState("no");
  const [otherPetsDetails, setOtherPetsDetails] = useState("");
  const [hoursAlone, setHoursAlone] = useState("2-5");
  const [petEnvironment, setPetEnvironment] = useState("indoors");

  // Read URL params
  useEffect(() => {
    const id = searchParams.get("petId");
    const name = searchParams.get("petName");
    if (id && name) {
      setPetId(id);
      setPetName(decodeURIComponent(name));
    }
  }, [searchParams]);

  // Validation function
  const validateStep = (step: number): boolean => {
    const currentErrors: Record<string, string> = {};

    if (step === 1) {
      if (!fullName.trim() || fullName.trim().length < 3) {
        currentErrors.fullName = "Please enter your full name (minimum 3 characters).";
      }
      if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
        currentErrors.email = "Please enter a valid email address.";
      }
      if (!phone.trim() || phone.trim().length < 8) {
        currentErrors.phone = "Please enter a valid phone number (minimum 8 digits).";
      }
      if (!address.trim()) {
        currentErrors.address = "Please enter your street address.";
      }
      if (!city.trim()) {
        currentErrors.city = "Please enter your city.";
      }
      if (!zipcode.trim() || zipcode.trim().length < 4) {
        currentErrors.zipcode = "Please enter a valid zipcode.";
      }
    }

    if (step === 2) {
      const adults = parseInt(adultsCount);
      if (isNaN(adults) || adults <= 0) {
        currentErrors.adultsCount = "There must be at least 1 adult in the household.";
      }
      
      const children = parseInt(childrenCount);
      if (isNaN(children) || children < 0) {
        currentErrors.childrenCount = "Children count cannot be negative.";
      }

      if (ownsHome === "rent" && landlordApproval === "no") {
        currentErrors.landlordApproval = "Landlord consent is mandatory to adopt a pet.";
      }
    }

    if (step === 3) {
      if (hasOtherPets === "yes" && !otherPetsDetails.trim()) {
        currentErrors.otherPetsDetails = "Please specify breed/age of other pets in the house.";
      }
    }

    setErrors(currentErrors);
    return Object.keys(currentErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setErrors({});
      setCurrentStep((prev) => prev + 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePrev = () => {
    setErrors({});
    setCurrentStep((prev) => prev - 1);
    window.scrollTo(0, 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(3)) {
      setErrors({});
      setIsSubmitting(true);

      // Mock API call to submit form
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        setApplicationId(`HTH-2026-${randomNum}`);
        window.scrollTo(0, 0);
      }, 1500);
    }
  };

  return (
    <div className={styles.applyPage}>
      {/* Header */}
      <section className={styles.headerSection}>
        <div className="container">
          <span className="badge badge-coral">Adoption Portal</span>
          <h1 style={{ fontSize: "2.75rem", marginTop: "12px" }}>Adoption Application</h1>
          <p style={{ maxWidth: "600px", margin: "12px auto 0 auto", color: "var(--text-secondary)" }}>
            Our standard pre-screen application collects living details, pet history, and contact details to match you safely with our adoptable residents.
          </p>
        </div>
      </section>

      {/* Stepper Wizard */}
      <section className="section" style={{ paddingTop: "40px" }}>
        <div className={`container ${styles.wizardContainer}`}>
          {!isSubmitted ? (
            <>
              {/* Stepper Header */}
              <div className={styles.stepperHeader}>
                <div className={styles.stepIndicator}>
                  <div
                    className={`${styles.stepCircle} ${
                      currentStep === 1
                        ? styles.stepCircleActive
                        : currentStep > 1
                        ? styles.stepCircleDone
                        : ""
                    }`}
                  >
                    {currentStep > 1 ? "✓" : "1"}
                  </div>
                  <span className={`${styles.stepLabel} ${currentStep === 1 ? styles.stepLabelActive : ""}`}>
                    Contact
                  </span>
                </div>
                <div className={styles.stepIndicator}>
                  <div
                    className={`${styles.stepCircle} ${
                      currentStep === 2
                        ? styles.stepCircleActive
                        : currentStep > 2
                        ? styles.stepCircleDone
                        : ""
                    }`}
                  >
                    {currentStep > 2 ? "✓" : "2"}
                  </div>
                  <span className={`${styles.stepLabel} ${currentStep === 2 ? styles.stepLabelActive : ""}`}>
                    Housing
                  </span>
                </div>
                <div className={styles.stepIndicator}>
                  <div
                    className={`${styles.stepCircle} ${
                      currentStep === 3 ? styles.stepCircleActive : ""
                    }`}
                  >
                    3
                  </div>
                  <span className={`${styles.stepLabel} ${currentStep === 3 ? styles.stepLabelActive : ""}`}>
                    Experience
                  </span>
                </div>
              </div>

              {/* Form Box */}
              <div className={styles.formCard}>
                {/* Pet Banner */}
                {petName && (
                  <div className={styles.petBanner}>
                    <svg
                      className={styles.petBannerIcon}
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      width="20"
                      height="20"
                    >
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                    <span className={styles.petBannerText}>
                      Applying to Adopt: <strong>{petName}</strong> (ID: {petId})
                    </span>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {/* STEP 1: Personal Details */}
                  {currentStep === 1 && (
                    <div>
                      <h3 className={styles.stepTitle}>1. Personal & Contact Details</h3>
                      
                      <div className="form-group">
                        <label htmlFor="fullName" className="form-label">Full Name</label>
                        <input
                          type="text"
                          id="fullName"
                          className="form-input"
                          placeholder="Johnathan Doe"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                        />
                        {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                      </div>

                      <div className={styles.fieldGrid}>
                        <div className="form-group">
                          <label htmlFor="email" className="form-label">Email Address</label>
                          <input
                            type="email"
                            id="email"
                            className="form-input"
                            placeholder="john@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                          {errors.email && <span className="form-error">{errors.email}</span>}
                        </div>
                        <div className="form-group">
                          <label htmlFor="phone" className="form-label">Phone Number</label>
                          <input
                            type="tel"
                            id="phone"
                            className="form-input"
                            placeholder="(555) 019-2834"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                          />
                          {errors.phone && <span className="form-error">{errors.phone}</span>}
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="address" className="form-label">Street Address</label>
                        <input
                          type="text"
                          id="address"
                          className="form-input"
                          placeholder="123 Harmony Circle"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                        />
                        {errors.address && <span className="form-error">{errors.address}</span>}
                      </div>

                      <div className={styles.fieldGrid}>
                        <div className="form-group">
                          <label htmlFor="city" className="form-label">City</label>
                          <input
                            type="text"
                            id="city"
                            className="form-input"
                            placeholder="San Francisco"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                          />
                          {errors.city && <span className="form-error">{errors.city}</span>}
                        </div>
                        <div className="form-group">
                          <label htmlFor="zipcode" className="form-label">Zipcode</label>
                          <input
                            type="text"
                            id="zipcode"
                            className="form-input"
                            placeholder="94101"
                            value={zipcode}
                            onChange={(e) => setZipcode(e.target.value)}
                          />
                          {errors.zipcode && <span className="form-error">{errors.zipcode}</span>}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: Housing Details */}
                  {currentStep === 2 && (
                    <div>
                      <h3 className={styles.stepTitle}>2. Housing & Household Conditions</h3>

                      <div className={styles.fieldGrid}>
                        <div className="form-group">
                          <label htmlFor="houseType" className="form-label">Housing Type</label>
                          <select
                            id="houseType"
                            className="form-select"
                            value={houseType}
                            onChange={(e) => setHouseType(e.target.value)}
                          >
                            <option value="House">House</option>
                            <option value="Apartment">Apartment</option>
                            <option value="Condo">Condo / Townhouse</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label">Ownership Status</label>
                          <div className={styles.radioGroup}>
                            <label className={styles.radioOption}>
                              <input
                                type="radio"
                                name="ownsHome"
                                value="own"
                                checked={ownsHome === "own"}
                                onChange={() => setOwnsHome("own")}
                              />
                              <span>Own Home</span>
                            </label>
                            <label className={styles.radioOption}>
                              <input
                                type="radio"
                                name="ownsHome"
                                value="rent"
                                checked={ownsHome === "rent"}
                                onChange={() => setOwnsHome("rent")}
                              />
                              <span>Rent Home</span>
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Conditional Landlord Approval */}
                      {ownsHome === "rent" && (
                        <div className="form-group" style={{ backgroundColor: "var(--bg-secondary)", padding: "16px", borderRadius: "var(--border-radius-md)", border: "1px solid var(--border-color)" }}>
                          <label className="form-label">Do you have landlord's permission to keep a pet?</label>
                          <div className={styles.radioGroup}>
                            <label className={styles.radioOption}>
                              <input
                                type="radio"
                                name="landlordApproval"
                                value="yes"
                                checked={landlordApproval === "yes"}
                                onChange={() => setLandlordApproval("yes")}
                              />
                              <span>Yes, I have written permission</span>
                            </label>
                            <label className={styles.radioOption}>
                              <input
                                type="radio"
                                name="landlordApproval"
                                value="no"
                                checked={landlordApproval === "no"}
                                onChange={() => setLandlordApproval("no")}
                              />
                              <span>No / Not yet confirmed</span>
                            </label>
                          </div>
                          {errors.landlordApproval && (
                            <span className="form-error" style={{ display: "block", marginTop: "8px" }}>
                              {errors.landlordApproval}
                            </span>
                          )}
                        </div>
                      )}

                      <div className={styles.fieldGrid}>
                        <div className="form-group">
                          <label className="form-label">Do you have a yard?</label>
                          <div className={styles.radioGroup}>
                            <label className={styles.radioOption}>
                              <input
                                type="radio"
                                name="hasYard"
                                value="yes"
                                checked={hasYard === "yes"}
                                onChange={() => setHasYard("yes")}
                              />
                              <span>Yes</span>
                            </label>
                            <label className={styles.radioOption}>
                              <input
                                type="radio"
                                name="hasYard"
                                value="no"
                                checked={hasYard === "no"}
                                onChange={() => setHasYard("no")}
                              />
                              <span>No yard</span>
                            </label>
                          </div>
                        </div>

                        {hasYard === "yes" && (
                          <div className="form-group">
                            <label className="form-label">Is your yard fenced?</label>
                            <div className={styles.radioGroup}>
                              <label className={styles.radioOption}>
                                <input
                                  type="radio"
                                  name="yardFenced"
                                  value="yes"
                                  checked={yardFenced === "yes"}
                                  onChange={() => setYardFenced("yes")}
                                />
                                <span>Yes, secure fencing</span>
                              </label>
                              <label className={styles.radioOption}>
                                <input
                                  type="radio"
                                  name="yardFenced"
                                  value="no"
                                  checked={yardFenced === "no"}
                                  onChange={() => setYardFenced("no")}
                                />
                                <span>No fencing</span>
                              </label>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className={styles.fieldGrid}>
                        <div className="form-group">
                          <label htmlFor="adultsCount" className="form-label">Adults in Household</label>
                          <input
                            type="number"
                            id="adultsCount"
                            className="form-input"
                            min="1"
                            value={adultsCount}
                            onChange={(e) => setAdultsCount(e.target.value)}
                          />
                          {errors.adultsCount && <span className="form-error">{errors.adultsCount}</span>}
                        </div>
                        <div className="form-group">
                          <label htmlFor="childrenCount" className="form-label">Children in Household</label>
                          <input
                            type="number"
                            id="childrenCount"
                            className="form-input"
                            min="0"
                            value={childrenCount}
                            onChange={(e) => setChildrenCount(e.target.value)}
                          />
                          {errors.childrenCount && <span className="form-error">{errors.childrenCount}</span>}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: Experience & Environment */}
                  {currentStep === 3 && (
                    <div>
                      <h3 className={styles.stepTitle}>3. Pet Care Experience & Plan</h3>

                      <div className={styles.fieldGrid}>
                        <div className="form-group">
                          <label className="form-label">Have you owned a pet before?</label>
                          <div className={styles.radioGroup}>
                            <label className={styles.radioOption}>
                              <input
                                type="radio"
                                name="ownedBefore"
                                value="yes"
                                checked={ownedBefore === "yes"}
                                onChange={() => setOwnedBefore("yes")}
                              />
                              <span>Yes, I am experienced</span>
                            </label>
                            <label className={styles.radioOption}>
                              <input
                                type="radio"
                                name="ownedBefore"
                                value="no"
                                checked={ownedBefore === "no"}
                                onChange={() => setOwnedBefore("no")}
                              />
                              <span>No, first-time owner</span>
                            </label>
                          </div>
                        </div>

                        <div className="form-group">
                          <label className="form-label">Are there other pets in your home?</label>
                          <div className={styles.radioGroup}>
                            <label className={styles.radioOption}>
                              <input
                                type="radio"
                                name="hasOtherPets"
                                value="yes"
                                checked={hasOtherPets === "yes"}
                                onChange={() => setHasOtherPets("yes")}
                              />
                              <span>Yes</span>
                            </label>
                            <label className={styles.radioOption}>
                              <input
                                type="radio"
                                name="hasOtherPets"
                                value="no"
                                checked={hasOtherPets === "no"}
                                onChange={() => setHasOtherPets("no")}
                              />
                              <span>No other pets</span>
                            </label>
                          </div>
                        </div>
                      </div>

                      {hasOtherPets === "yes" && (
                        <div className="form-group">
                          <label htmlFor="otherPetsDetails" className="form-label">Details of current pets (Breed, Age, Gender)</label>
                          <textarea
                            id="otherPetsDetails"
                            className="form-textarea"
                            rows={3}
                            placeholder="e.g. 3-year-old Golden Retriever (male), 1-year-old Siamese cat (female)"
                            value={otherPetsDetails}
                            onChange={(e) => setOtherPetsDetails(e.target.value)}
                          />
                          {errors.otherPetsDetails && <span className="form-error">{errors.otherPetsDetails}</span>}
                        </div>
                      )}

                      <div className={styles.fieldGrid}>
                        <div className="form-group">
                          <label htmlFor="hoursAlone" className="form-label">Hours pet will spend alone daily</label>
                          <select
                            id="hoursAlone"
                            className="form-select"
                            value={hoursAlone}
                            onChange={(e) => setHoursAlone(e.target.value)}
                          >
                            <option value="less-2">Less than 2 hours</option>
                            <option value="2-5">2 to 5 hours</option>
                            <option value="5-8">5 to 8 hours</option>
                            <option value="8-plus">8+ hours</option>
                          </select>
                        </div>

                        <div className="form-group">
                          <label htmlFor="petEnvironment" className="form-label">Where will the pet spend its time?</label>
                          <select
                            id="petEnvironment"
                            className="form-select"
                            value={petEnvironment}
                            onChange={(e) => setPetEnvironment(e.target.value)}
                          >
                            <option value="indoors">Indoors mostly</option>
                            <option value="outdoors">Outdoors mostly</option>
                            <option value="both">Access to both indoors & outdoors</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className={styles.navigationButtons}>
                    {currentStep > 1 ? (
                      <button type="button" onClick={handlePrev} className="btn btn-outline" style={{ padding: "12px 30px" }}>
                        Back
                      </button>
                    ) : (
                      <div /> // placeholder for spacing
                    )}

                    {currentStep < 3 ? (
                      <button type="button" onClick={handleNext} className="btn btn-primary" style={{ padding: "12px 36px" }}>
                        Continue
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="btn btn-yellow"
                        style={{ padding: "12px 42px" }}
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Submitting application..." : "Submit Application"}
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </>
          ) : (
            /* Success Splash Screen */
            <div className={styles.successSplash}>
              <div className={styles.successBadge}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" width="40" height="40">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div>
                <h2 style={{ fontSize: "2rem", fontFamily: "var(--font-display)", marginBottom: "8px" }}>
                  Application Submitted!
                </h2>
                <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", maxWidth: "480px", margin: "0 auto" }}>
                  Your pre-screen questionnaire was sent to the managing shelter NGO. We have sent a copy of this confirmation receipt to your email.
                </p>
              </div>

              {/* Receipt card details */}
              <div className={styles.receiptCard}>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Application ID</span>
                  <span className={styles.receiptVal}>{applicationId}</span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Pet Preference</span>
                  <span className={styles.receiptVal} style={{ color: "var(--accent-primary)" }}>
                    {petName ? `${petName} (ID: ${petId})` : "General Match Matching"}
                  </span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Applicant Name</span>
                  <span className={styles.receiptVal}>{fullName}</span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Contact Phone</span>
                  <span className={styles.receiptVal}>{phone}</span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Location Zipcode</span>
                  <span className={styles.receiptVal}>{zipcode}</span>
                </div>
                <div className={styles.receiptRow}>
                  <span className={styles.receiptLabel}>Current Status</span>
                  <span className={styles.receiptVal} style={{ color: "var(--accent-secondary)" }}>
                    NGO Pre-Screen In Progress
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "12px", width: "100%", maxWidth: "480px", marginTop: "10px" }}>
                <Link href="/find-pets" className="btn btn-outline" style={{ flex: 1, textAlign: "center" }}>
                  Browse More Pets
                </Link>
                <Link href="/" className="btn btn-primary" style={{ flex: 1, textAlign: "center" }}>
                  Return Home
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function ApplyPage() {
  return (
    <Suspense fallback={
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh", flexDirection: "column", gap: "16px" }}>
        <div style={{ width: "40px", height: "40px", borderRadius: "50%", border: "4px solid var(--accent-primary-light)", borderTopColor: "var(--accent-primary)", animation: "float 2s linear infinite" }}></div>
        <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-display)" }}>Opening Adoption Portal...</p>
      </div>
    }>
      <ApplyFormContent />
    </Suspense>
  );
}

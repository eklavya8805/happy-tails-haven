"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import styles from "./page.module.css";
import { pets, Pet } from "@/data/pets";
import { ngos } from "@/data/ngos";
import { resolveLocation, getHaversineDistance } from "@/utils/location";
import PetIllustration from "@/components/PetIllustration";
import Link from "next/link";

function FindPetsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Search parameters
  const [query, setQuery] = useState("");
  const [locationInput, setLocationInput] = useState("");
  const [radius, setRadius] = useState("any");
  const [species, setSpecies] = useState("any");
  const [age, setAge] = useState("any");
  const [size, setSize] = useState("any");
  const [gender, setGender] = useState("any");

  // State
  const [filteredPets, setFilteredPets] = useState<Pet[]>([]);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [searchFeedback, setSearchFeedback] = useState("");

  // Sync state from query parameters (for direct links e.g. from Featured Home Page)
  useEffect(() => {
    const petId = searchParams.get("id");
    if (petId) {
      const pet = pets.find((p) => p.id === petId);
      if (pet) {
        setSelectedPet(pet);
      }
    }
  }, [searchParams]);

  // Execute Search Filter
  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    let results = [...pets];
    let feedback = "";

    // 1. Filter by status (we show available pets first, or all)
    results = results.filter((pet) => pet.status === "Available");

    // 2. Filter by Search Query
    if (query.trim()) {
      const q = query.toLowerCase();
      results = results.filter(
        (pet) =>
          pet.name.toLowerCase().includes(q) ||
          pet.breed.toLowerCase().includes(q) ||
          pet.description.toLowerCase().includes(q)
      );
    }

    // 3. Filter by Location & Radius
    if (locationInput.trim()) {
      const resolved = resolveLocation(locationInput);
      if (resolved) {
        feedback += `Near ${resolved.name}`;
        
        if (radius !== "any") {
          const maxDistance = parseFloat(radius);
          feedback += ` within ${maxDistance} km`;
          
          results = results.filter((pet) => {
            const distance = getHaversineDistance(
              resolved.lat,
              resolved.lon,
              pet.location.lat,
              pet.location.lon
            );
            return distance <= maxDistance;
          });
        } else {
          // If no radius but location input, sort by proximity
          results.sort((a, b) => {
            const distA = getHaversineDistance(
              resolved.lat,
              resolved.lon,
              a.location.lat,
              a.location.lon
            );
            const distB = getHaversineDistance(
              resolved.lat,
              resolved.lon,
              b.location.lat,
              b.location.lon
            );
            return distA - distB;
          });
        }
      } else {
        // Location entered but not resolved, filter out everything and warn
        results = [];
        feedback = `Location "${locationInput}" not found in our database (try New York, 94101, Los Angeles, Seattle, 60601, etc.)`;
        setSearchFeedback(feedback);
        setFilteredPets([]);
        return;
      }
    }

    // 4. Filter by Dropdowns
    if (species !== "any") {
      results = results.filter((pet) => pet.type === species);
    }
    if (age !== "any") {
      results = results.filter((pet) => pet.age === age);
    }
    if (size !== "any") {
      results = results.filter((pet) => pet.size === size);
    }
    if (gender !== "any") {
      results = results.filter((pet) => pet.gender === gender);
    }

    setFilteredPets(results);
    setSearchFeedback(feedback);
  };

  // Initial load
  useEffect(() => {
    handleSearch();
  }, [species, age, size, gender]); // Autofilter when dropdowns change

  const handleReset = () => {
    setQuery("");
    setLocationInput("");
    setRadius("any");
    setSpecies("any");
    setAge("any");
    setSize("any");
    setGender("any");
    setFilteredPets(pets.filter((pet) => pet.status === "Available"));
    setSearchFeedback("");
  };

  const closePetModal = () => {
    setSelectedPet(null);
    // Clear URL query
    router.replace("/find-pets");
  };

  // Get NGO Info for selected pet
  const selectedPetNgo = selectedPet ? ngos.find((n) => n.id === selectedPet.ngoId) : null;

  return (
    <div className={styles.findPets}>
      {/* Header */}
      <section className={styles.headerSection}>
        <div className="container">
          <span className="badge badge-coral">Find Friends</span>
          <h1 style={{ fontSize: "2.75rem", marginTop: "12px" }}>Find Adoptable Pets</h1>
          <p style={{ maxWidth: "600px", margin: "12px auto 0 auto", color: "var(--text-secondary)" }}>
            Search our comprehensive directory of animals looking for their forever homes. Filter by location and characteristics to find your perfect match.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: "0" }}>
        <div className="container">
          {/* Search Dashboard */}
          <div className={`${styles.searchDashboard} glass`}>
            <form onSubmit={handleSearch} className={styles.searchForm}>
              {/* Row 1: Search, Location, Radius */}
              <div className={styles.inputRow}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="search" className="form-label">Search Keywords</label>
                  <input
                    type="text"
                    id="search"
                    className="form-input"
                    placeholder="Search breed, name, keywords (e.g. retriever, playful)"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="location" className="form-label">City or Zipcode</label>
                  <input
                    type="text"
                    id="location"
                    className="form-input"
                    placeholder="e.g. Seattle, 94101"
                    value={locationInput}
                    onChange={(e) => setLocationInput(e.target.value)}
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="radius" className="form-label">Radius (Distance)</label>
                  <select
                    id="radius"
                    className="form-select"
                    value={radius}
                    onChange={(e) => setRadius(e.target.value)}
                  >
                    <option value="any">Any distance</option>
                    <option value="15">Within 15 km</option>
                    <option value="35">Within 35 km</option>
                    <option value="75">Within 75 km</option>
                    <option value="150">Within 150 km</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Animal options */}
              <div className={styles.filterRow}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="species" className="form-label">Pet Type</label>
                  <select
                    id="species"
                    className="form-select"
                    value={species}
                    onChange={(e) => setSpecies(e.target.value)}
                  >
                    <option value="any">Any Species</option>
                    <option value="dog">Dog</option>
                    <option value="cat">Cat</option>
                    <option value="rabbit">Rabbit</option>
                    <option value="bird">Bird</option>
                  </select>
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="age" className="form-label">Age Group</label>
                  <select
                    id="age"
                    className="form-select"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  >
                    <option value="any">Any Age</option>
                    <option value="Puppy">Puppy / Kitten</option>
                    <option value="Young">Young</option>
                    <option value="Adult">Adult</option>
                    <option value="Senior">Senior</option>
                  </select>
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="size" className="form-label">Size</label>
                  <select
                    id="size"
                    className="form-select"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                  >
                    <option value="any">Any Size</option>
                    <option value="Small">Small (up to 10kg)</option>
                    <option value="Medium">Medium (10 - 25kg)</option>
                    <option value="Large">Large (25kg+)</option>
                  </select>
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="gender" className="form-label">Gender</label>
                  <select
                    id="gender"
                    className="form-select"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                  >
                    <option value="any">Any Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>

              {/* Submit / Reset Actions */}
              <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "10px" }}>
                <button type="button" onClick={handleReset} className="btn btn-outline" style={{ padding: "10px 24px" }}>
                  Reset Filters
                </button>
                <button type="submit" className="btn btn-primary" style={{ padding: "10px 32px" }}>
                  Search Pets
                </button>
              </div>
            </form>
          </div>

          {/* Results Area */}
          <div className={styles.resultsHeader}>
            <span className={styles.resultsCount}>
              {filteredPets.length} adoptable {filteredPets.length === 1 ? "pet" : "pets"} found
            </span>
            {searchFeedback && (
              <span className="badge badge-amber" style={{ fontSize: "0.9rem" }}>
                {searchFeedback}
              </span>
            )}
          </div>

          {filteredPets.length > 0 ? (
            <div className="cards-grid">
              {filteredPets.map((pet) => (
                <div key={pet.id} className={styles.petCard} style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                  {/* Card content identical to home page for consistency */}
                  <div style={{ position: "relative", height: "220px", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)", borderTopLeftRadius: "var(--border-radius-lg)", borderTopRightRadius: "var(--border-radius-lg)", overflow: "hidden" }}>
                    <PetIllustration type={pet.type} color={pet.colorTheme} />
                    <span className="badge badge-gray" style={{ position: "absolute", top: "16px", right: "16px" }}>
                      {pet.gender}
                    </span>
                  </div>
                  <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "16px", flexGrow: 1, border: "1px solid var(--border-color)", borderTop: "none", borderBottomLeftRadius: "var(--border-radius-lg)", borderBottomRightRadius: "var(--border-radius-lg)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <h3 style={{ fontSize: "1.3rem", fontWeight: 700 }}>{pet.name}</h3>
                        <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "2px" }}>{pet.breed}</p>
                      </div>
                      <span className="badge badge-coral">{pet.age}</span>
                    </div>
                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                      {pet.vaccinated && <span className="badge badge-green" style={{ fontSize: "0.75rem" }}>Vaccinated</span>}
                      {pet.trained && <span className="badge badge-green" style={{ fontSize: "0.75rem" }}>Trained</span>}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "auto", borderTop: "1px solid var(--border-color)", paddingTop: "16px" }}>
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" style={{ color: "var(--accent-primary)" }}>
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                      </svg>
                      <span>{pet.location.city}, {pet.location.zipcode}</span>
                    </div>
                    <button
                      onClick={() => setSelectedPet(pet)}
                      className="btn btn-secondary"
                      style={{ width: "100%", marginTop: "8px" }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.noResults}>
              <svg
                className={styles.noResultsSvg}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                width="64"
                height="64"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M8 15h8" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
              </svg>
              <h3>No Pets Match Your Criteria</h3>
              <p style={{ color: "var(--text-secondary)", maxWidth: "400px" }}>
                We couldn't find any adoptable pets matching your current filters. Try resetting the filters or widening your distance search radius.
              </p>
              <button onClick={handleReset} className="btn btn-primary" style={{ marginTop: "12px" }}>
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 5. Pet Details Modal Popup */}
      {selectedPet && (
        <div className="modal-overlay" onClick={closePetModal}>
          <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalImageWrapper}>
              <PetIllustration type={selectedPet.type} color={selectedPet.colorTheme} className={styles.modalImageSvg} />
            </div>
            <div className={styles.modalContent}>
              <button className={styles.closeButton} onClick={closePetModal} aria-label="Close modal">
                ✕
              </button>
              
              <div className={styles.modalTitleRow}>
                <div>
                  <h2 className={styles.modalPetName}>{selectedPet.name}</h2>
                  <p className={styles.modalPetBreed}>{selectedPet.breed}</p>
                </div>
                <span className="badge badge-coral" style={{ fontSize: "1rem" }}>{selectedPet.age}</span>
              </div>

              <div className={styles.badgesRow}>
                <span className="badge badge-gray">{selectedPet.gender}</span>
                <span className="badge badge-gray">{selectedPet.size} Size</span>
                <span className="badge badge-amber">{selectedPet.location.city}</span>
              </div>

              <div>
                <h4 className={styles.modalSectionTitle}>About Me</h4>
                <p style={{ fontSize: "0.95rem", lineHeight: 1.6 }}>{selectedPet.description}</p>
              </div>

              <div>
                <h4 className={styles.modalSectionTitle}>Temperament & Health</h4>
                <div className={styles.characteristicsGrid}>
                  <div className={styles.charItem}>
                    {selectedPet.vaccinated ? (
                      <span className={styles.charIcon}>✓</span>
                    ) : (
                      <span className={styles.charIconCross}>✕</span>
                    )}
                    <span>Vaccinated & Neutered</span>
                  </div>
                  <div className={styles.charItem}>
                    {selectedPet.trained ? (
                      <span className={styles.charIcon}>✓</span>
                    ) : (
                      <span className={styles.charIconCross}>✕</span>
                    )}
                    <span>House-trained</span>
                  </div>
                  <div className={styles.charItem}>
                    {selectedPet.friendly ? (
                      <span className={styles.charIcon}>✓</span>
                    ) : (
                      <span className={styles.charIconCross}>✕</span>
                    )}
                    <span>Good with kids & other pets</span>
                  </div>
                </div>
              </div>

              {selectedPetNgo && (
                <div className={styles.ngoPanel}>
                  <h4 className={styles.ngoName}>Managed by: {selectedPetNgo.name}</h4>
                  <p className={styles.ngoContact}>
                    📍 Location: {selectedPetNgo.location} <br />
                    ✉ Email: {selectedPetNgo.contactEmail} <br />
                    📞 Phone: {selectedPetNgo.phone}
                  </p>
                </div>
              )}

              <div className={styles.modalActions}>
                <button className="btn btn-outline" onClick={closePetModal} style={{ flex: 1 }}>
                  Go Back
                </button>
                <Link
                  href={`/apply?petId=${selectedPet.id}&petName=${encodeURIComponent(selectedPet.name)}`}
                  className="btn btn-primary"
                  style={{ flex: 1.5, textAlign: "center" }}
                >
                  Apply to Adopt {selectedPet.name}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function FindPetsPage() {
  return (
    <Suspense fallback={
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh", flexDirection: "column", gap: "16px" }}>
        <div style={{ width: "40px", height: "40px", borderRadius: "50%", border: "4px solid var(--accent-primary-light)", borderTopColor: "var(--accent-primary)", animation: "float 2s linear infinite" }}></div>
        <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-display)" }}>Loading Pet Directory...</p>
      </div>
    }>
      <FindPetsContent />
    </Suspense>
  );
}

// A simple geographical helper containing mock coordinate lookups for key cities and zipcodes
// along with Haversine distance formula to mock real geographical search.

export interface Coordinates {
  lat: number;
  lon: number;
  name: string;
}

export const locationDatabase: Record<string, Coordinates> = {
  // Cities
  "san francisco": { lat: 37.7749, lon: -122.4194, name: "San Francisco, CA" },
  "oakland": { lat: 37.7749, lon: -122.2244, name: "Oakland, CA" },
  "los angeles": { lat: 34.0522, lon: -118.2437, name: "Los Angeles, CA" },
  "long beach": { lat: 33.7701, lon: -118.1937, name: "Long Beach, CA" },
  "new york": { lat: 40.7128, lon: -74.0060, name: "New York, NY" },
  "brooklyn": { lat: 40.6925, lon: -73.9903, name: "Brooklyn, NY" },
  "chicago": { lat: 41.8781, lon: -87.6298, name: "Chicago, IL" },
  "evanston": { lat: 42.0451, lon: -87.6877, name: "Evanston, IL" },
  "houston": { lat: 29.7604, lon: -95.3698, name: "Houston, TX" },
  "seattle": { lat: 47.6062, lon: -122.3321, name: "Seattle, WA" },
  "tacoma": { lat: 47.2529, lon: -122.4443, name: "Tacoma, WA" },

  // Zipcodes
  "94101": { lat: 37.7749, lon: -122.4194, name: "San Francisco (94101)" },
  "94601": { lat: 37.7749, lon: -122.2244, name: "Oakland (94601)" },
  "90001": { lat: 34.0522, lon: -118.2437, name: "Los Angeles (90001)" },
  "90801": { lat: 33.7701, lon: -118.1937, name: "Long Beach (90801)" },
  "10001": { lat: 40.7128, lon: -74.0060, name: "New York (10001)" },
  "11201": { lat: 40.6925, lon: -73.9903, name: "Brooklyn (11201)" },
  "60601": { lat: 41.8781, lon: -87.6298, name: "Chicago (60601)" },
  "60201": { lat: 42.0451, lon: -87.6877, name: "Evanston (60201)" },
  "77001": { lat: 29.7604, lon: -95.3698, name: "Houston (77001)" },
  "98101": { lat: 47.6062, lon: -122.3321, name: "Seattle (98101)" },
  "98401": { lat: 47.2529, lon: -122.4443, name: "Tacoma (98401)" },
};

/**
 * Calculates the distance in kilometers between two points using the Haversine formula.
 */
export function getHaversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of Earth in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
      
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Distance in km
}

/**
 * Resolves a search term (which can be a city name or zipcode) to coordinates.
 */
export function resolveLocation(term: string): Coordinates | null {
  const cleanTerm = term.trim().toLowerCase();
  
  if (locationDatabase[cleanTerm]) {
    return locationDatabase[cleanTerm];
  }
  
  // Try partial matches for city names
  for (const key of Object.keys(locationDatabase)) {
    if (isNaN(Number(key)) && key.includes(cleanTerm)) {
      return locationDatabase[key];
    }
  }
  
  return null;
}

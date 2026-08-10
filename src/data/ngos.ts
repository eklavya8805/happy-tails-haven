export interface NGO {
  id: string;
  name: string;
  description: string;
  mission: string;
  location: string;
  contactEmail: string;
  phone: string;
  website: string;
  donationTarget: number;
  donationRaised: number;
  stats: {
    animalsRescued: number;
    adoptionsCompleted: number;
    activeVolunteers: number;
  };
}

export const ngos: NGO[] = [
  {
    id: "ngo-sf-rescue",
    name: "Bay Area Pet Rescue",
    description: "Bay Area Pet Rescue is dedicated to rescuing homeless, abandoned, and abused animals in the San Francisco Bay Area. We provide medical care, rehabilitation, and finding loving forever homes.",
    mission: "To rescue, rehabilitate, and rehome pets in need while advocating for animal welfare through community education.",
    location: "San Francisco, CA",
    contactEmail: "info@bayareapetrescue.org",
    phone: "(415) 555-0192",
    website: "https://example.org/bay-area-rescue",
    donationTarget: 50000,
    donationRaised: 38200,
    stats: {
      animalsRescued: 1420,
      adoptionsCompleted: 1150,
      activeVolunteers: 180
    }
  },
  {
    id: "ngo-la-claws",
    name: "LA Claws & Paws",
    description: "LA Claws & Paws works across Los Angeles County to reduce pet homelessness and shelter euthanasia. We rescue animals from high-kill shelters and place them in loving foster homes.",
    mission: "Saving shelter pets in Los Angeles through rescue, foster care networks, and accessible spay/neuter resources.",
    location: "Los Angeles, CA",
    contactEmail: "hello@laclawsandpaws.org",
    phone: "(310) 555-0143",
    website: "https://example.org/la-claws-paws",
    donationTarget: 75000,
    donationRaised: 52100,
    stats: {
      animalsRescued: 2890,
      adoptionsCompleted: 2450,
      activeVolunteers: 310
    }
  },
  {
    id: "ngo-ny-paws",
    name: "Empire State Humane & Paws",
    description: "Serving New York City's five boroughs, Empire State Humane & Paws rescues abandoned city pets, provides state-of-the-art veterinary care, and runs community adoption events.",
    mission: "Empowering New Yorkers to adopt, foster, and protect companion animals while fighting animal cruelty.",
    location: "New York, NY",
    contactEmail: "contact@empirepaws.org",
    phone: "(212) 555-0188",
    website: "https://example.org/empire-paws",
    donationTarget: 100000,
    donationRaised: 89400,
    stats: {
      animalsRescued: 4300,
      adoptionsCompleted: 3900,
      activeVolunteers: 450
    }
  },
  {
    id: "ngo-chicago-tails",
    name: "Windy City Tails",
    description: "Windy City Tails is a Chicago-based shelter focusing on rescue and behavioral training. We believe every pet is adoptable with the right training, love, and patience.",
    mission: "Bridging the gap between shelters and forever homes through positive reinforcement training and compassionate rescue.",
    location: "Chicago, IL",
    contactEmail: "info@windycitytails.org",
    phone: "(312) 555-0155",
    website: "https://example.org/windy-city-tails",
    donationTarget: 60000,
    donationRaised: 42300,
    stats: {
      animalsRescued: 1750,
      adoptionsCompleted: 1510,
      activeVolunteers: 210
    }
  },
  {
    id: "ngo-houston-safe",
    name: "Houston Safe Haven Pets",
    description: "Houston Safe Haven Pets rescues pets affected by natural disasters, abandonment, and street homelessness. We operate a beautiful open-leash sanctuary in Texas.",
    mission: "Providing sanctuary, medical recovery, and loving adoption services for Texas animals in distress.",
    location: "Houston, TX",
    contactEmail: "support@houstonsafehaven.org",
    phone: "(713) 555-0122",
    website: "https://example.org/houston-safe-haven",
    donationTarget: 45000,
    donationRaised: 18900,
    stats: {
      animalsRescued: 980,
      adoptionsCompleted: 750,
      activeVolunteers: 95
    }
  },
  {
    id: "ngo-seattle-hope",
    name: "Emerald City Pet Hope",
    description: "Emerald City Pet Hope operates in the Pacific Northwest. We rescue pets, support low-income pet parents with food pantries, and promote senior-to-senior pet adoptions.",
    mission: "Strengthening the human-animal bond in Seattle through compassionate rescue, resources, and community care.",
    location: "Seattle, WA",
    contactEmail: "adopt@emeraldcitypethope.org",
    phone: "(206) 555-0176",
    website: "https://example.org/emerald-city-hope",
    donationTarget: 55000,
    donationRaised: 41200,
    stats: {
      animalsRescued: 1650,
      adoptionsCompleted: 1420,
      activeVolunteers: 175
    }
  }
];

export interface Pet {
  id: string;
  name: string;
  type: 'dog' | 'cat' | 'rabbit' | 'bird';
  breed: string;
  age: 'Puppy' | 'Kitten' | 'Young' | 'Adult' | 'Senior';
  size: 'Small' | 'Medium' | 'Large';
  gender: 'Male' | 'Female';
  description: string;
  vaccinated: boolean;
  trained: boolean;
  friendly: boolean;
  location: {
    city: string;
    zipcode: string;
    lat: number;
    lon: number;
  };
  ngoId: string;
  status: 'Available' | 'Adopted';
  colorTheme: string; // Used to draw custom colorful SVGs
}

export const pets: Pet[] = [
  {
    id: "1",
    name: "Bella",
    type: "dog",
    breed: "Golden Retriever",
    age: "Puppy",
    size: "Medium",
    gender: "Female",
    description: "Bella is a bundle of joy! She loves playing fetch, enjoys cuddles, and is very eager to learn new tricks. She is looking for an active family who will play with her.",
    vaccinated: true,
    trained: false,
    friendly: true,
    location: {
      city: "San Francisco",
      zipcode: "94101",
      lat: 37.7749,
      lon: -122.4194
    },
    ngoId: "ngo-sf-rescue",
    status: "Available",
    colorTheme: "#FFD97D"
  },
  {
    id: "2",
    name: "Milo",
    type: "cat",
    breed: "Tabby",
    age: "Young",
    size: "Small",
    gender: "Male",
    description: "Milo is a curious little kitty who loves exploring high shelves and playing with feather wands. He's very affectionate and purrs loudly when scratched behind the ears.",
    vaccinated: true,
    trained: true,
    friendly: true,
    location: {
      city: "Oakland",
      zipcode: "94601",
      lat: 37.7749,
      lon: -122.2244
    },
    ngoId: "ngo-sf-rescue",
    status: "Available",
    colorTheme: "#FF9B85"
  },
  {
    id: "3",
    name: "Rocky",
    type: "dog",
    breed: "German Shepherd",
    age: "Adult",
    size: "Large",
    gender: "Male",
    description: "Rocky is a loyal, protective, and intelligent companion. He knows basic commands and is looking for a home where he can get mental stimulation and daily exercise.",
    vaccinated: true,
    trained: true,
    friendly: true,
    location: {
      city: "Los Angeles",
      zipcode: "90001",
      lat: 34.0522,
      lon: -118.2437
    },
    ngoId: "ngo-la-claws",
    status: "Available",
    colorTheme: "#C18C5D"
  },
  {
    id: "4",
    name: "Luna",
    type: "cat",
    breed: "Siamese",
    age: "Adult",
    size: "Medium",
    gender: "Female",
    description: "Luna is a beautiful, talkative Siamese cat. She loves sitting in sunny spots and being the center of attention. She would prefer being the only pet in the household.",
    vaccinated: true,
    trained: true,
    friendly: false,
    location: {
      city: "Long Beach",
      zipcode: "90801",
      lat: 33.7701,
      lon: -118.1937
    },
    ngoId: "ngo-la-claws",
    status: "Available",
    colorTheme: "#BCE5EC"
  },
  {
    id: "5",
    name: "Oliver",
    type: "rabbit",
    breed: "Holland Lop",
    age: "Young",
    size: "Small",
    gender: "Male",
    description: "Oliver is an adorable lop-eared bunny. He is gentle and loves fresh greens like cilantro and parsley. He loves roaming around in a safe, pet-proofed indoor area.",
    vaccinated: false,
    trained: true,
    friendly: true,
    location: {
      city: "New York",
      zipcode: "10001",
      lat: 40.7128,
      lon: -74.0060
    },
    ngoId: "ngo-ny-paws",
    status: "Available",
    colorTheme: "#D4F1F9"
  },
  {
    id: "6",
    name: "Daisy",
    type: "dog",
    breed: "French Bulldog",
    age: "Young",
    size: "Small",
    gender: "Female",
    description: "Daisy is an energetic Frenchie who loves everyone she meets. She gets along great with other dogs and kids. Her favorite activity is taking naps right next to you.",
    vaccinated: true,
    trained: true,
    friendly: true,
    location: {
      city: "Brooklyn",
      zipcode: "11201",
      lat: 40.6925,
      lon: -73.9903
    },
    ngoId: "ngo-ny-paws",
    status: "Available",
    colorTheme: "#EAD5C3"
  },
  {
    id: "7",
    name: "Charlie",
    type: "bird",
    breed: "Cockatiel",
    age: "Adult",
    size: "Small",
    gender: "Male",
    description: "Charlie is a charming cockatiel who can whistle popular tunes. He loves interacting with humans and sitting on shoulders. He requires a spacious cage and daily out-of-cage time.",
    vaccinated: false,
    trained: false,
    friendly: true,
    location: {
      city: "Chicago",
      zipcode: "60601",
      lat: 41.8781,
      lon: -87.6298
    },
    ngoId: "ngo-chicago-tails",
    status: "Available",
    colorTheme: "#FFF5C3"
  },
  {
    id: "8",
    name: "Lucy",
    type: "cat",
    breed: "Persian",
    age: "Senior",
    size: "Medium",
    gender: "Female",
    description: "Lucy is a sweet, quiet senior cat. She is very calm, prefers a peaceful household, and loves being groomed. She is the perfect companion for a quiet apartment.",
    vaccinated: true,
    trained: true,
    friendly: true,
    location: {
      city: "Evanston",
      zipcode: "60201",
      lat: 42.0451,
      lon: -87.6877
    },
    ngoId: "ngo-chicago-tails",
    status: "Available",
    colorTheme: "#E2E2E2"
  },
  {
    id: "9",
    name: "Max",
    type: "dog",
    breed: "Beagle",
    age: "Adult",
    size: "Medium",
    gender: "Male",
    description: "Max has a wonderful sense of smell and loves exploring trails. He is very social and does well with other dogs. He needs a secure yard as he loves to follow scents.",
    vaccinated: true,
    trained: true,
    friendly: true,
    location: {
      city: "Houston",
      zipcode: "77001",
      lat: 29.7604,
      lon: -95.3698
    },
    ngoId: "ngo-houston-safe",
    status: "Available",
    colorTheme: "#ECC19C"
  },
  {
    id: "10",
    name: "Coco",
    type: "rabbit",
    breed: "Angora",
    age: "Adult",
    size: "Medium",
    gender: "Female",
    description: "Coco is a fluffy Angora rabbit with a heart of gold. She is a bit shy at first but warms up with treats. Her beautiful coat requires regular brushing.",
    vaccinated: false,
    trained: false,
    friendly: true,
    location: {
      city: "Houston",
      zipcode: "77001",
      lat: 29.7604,
      lon: -95.3698
    },
    ngoId: "ngo-houston-safe",
    status: "Available",
    colorTheme: "#F3D8C7"
  },
  {
    id: "11",
    name: "Bailey",
    type: "dog",
    breed: "Labrador Retriever",
    age: "Senior",
    size: "Large",
    gender: "Male",
    description: "Bailey is a gentle giant with a heart full of love. He is great with kids, extremely patient, and well-behaved. He is looking for a comfy couch to spend his retirement years.",
    vaccinated: true,
    trained: true,
    friendly: true,
    location: {
      city: "Seattle",
      zipcode: "98101",
      lat: 47.6062,
      lon: -122.3321
    },
    ngoId: "ngo-seattle-hope",
    status: "Available",
    colorTheme: "#E9D2B5"
  },
  {
    id: "12",
    name: "Cleo",
    type: "cat",
    breed: "Maine Coon",
    age: "Young",
    size: "Large",
    gender: "Female",
    description: "Cleo is a stunning Maine Coon with a playful, dog-like personality. She is huge, fluffy, and loves playing with water. She gets along well with other pets.",
    vaccinated: true,
    trained: true,
    friendly: true,
    location: {
      city: "Tacoma",
      zipcode: "98401",
      lat: 47.2529,
      lon: -122.4443
    },
    ngoId: "ngo-seattle-hope",
    status: "Available",
    colorTheme: "#D5D8DC"
  },
  {
    id: "13",
    name: "Teddy",
    type: "dog",
    breed: "Poodle Mix",
    age: "Puppy",
    size: "Small",
    gender: "Male",
    description: "Teddy is an adorable, hypoallergenic puppy. He is energetic, quick to learn, and loves people. He will require regular grooming and plenty of training.",
    vaccinated: false,
    trained: false,
    friendly: true,
    location: {
      city: "San Francisco",
      zipcode: "94101",
      lat: 37.7749,
      lon: -122.4194
    },
    ngoId: "ngo-sf-rescue",
    status: "Available",
    colorTheme: "#ECCBB0"
  },
  {
    id: "14",
    name: "Lily",
    type: "cat",
    breed: "Ragdoll",
    age: "Kitten",
    size: "Small",
    gender: "Female",
    description: "Lily is a tiny, blue-eyed Ragdoll kitten who goes limp with joy when held. She is incredibly sweet, quiet, and enjoys sleeping in warm laps.",
    vaccinated: true,
    trained: true,
    friendly: true,
    location: {
      city: "New York",
      zipcode: "10001",
      lat: 40.7128,
      lon: -74.0060
    },
    ngoId: "ngo-ny-paws",
    status: "Adopted",
    colorTheme: "#FADBD8"
  },
  {
    id: "15",
    name: "Sky",
    type: "bird",
    breed: "Budgerigar",
    age: "Young",
    size: "Small",
    gender: "Female",
    description: "Sky is a beautiful bright blue budgie. She loves chatting with other birds and playing with bell toys. She is very active and chirps happily in the morning.",
    vaccinated: false,
    trained: false,
    friendly: true,
    location: {
      city: "Los Angeles",
      zipcode: "90001",
      lat: 34.0522,
      lon: -118.2437
    },
    ngoId: "ngo-la-claws",
    status: "Available",
    colorTheme: "#D4E6F1"
  }
];

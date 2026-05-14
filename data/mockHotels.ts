export interface Hotel {
  id: string;
  name: string;
  stars: number;
  location: string;
  city: string;
  country: string;
  image: string;
  basePrice: number;
  currency: string;
  amenities: string[];
  description: string;
}

const cities = [
  { city: 'Rome', country: 'Italy' },
  { city: 'Paris', country: 'France' },
  { city: 'Barcelona', country: 'Spain' },
  { city: 'Berlin', country: 'Germany' },
  { city: 'Amsterdam', country: 'Netherlands' },
  { city: 'Prague', country: 'Czech Republic' },
  { city: 'Vienna', country: 'Austria' },
  { city: 'Budapest', country: 'Hungary' },
  { city: 'Venice', country: 'Italy' },
  { city: 'Florence', country: 'Italy' },
  { city: 'Madrid', country: 'Spain' },
  { city: 'Athens', country: 'Greece' },
  { city: 'Lisbon', country: 'Portugal' },
  { city: 'Istanbul', country: 'Turkey' },
  { city: 'London', country: 'United Kingdom' },
  { city: 'Dublin', country: 'Ireland' },
  { city: 'Copenhagen', country: 'Denmark' },
  { city: 'Stockholm', country: 'Sweden' },
  { city: 'Zurich', country: 'Switzerland' },
  { city: 'Geneva', country: 'Switzerland' },
];

const hotelNames = [
  'Grand Palace', 'Royal Crown', 'Luxury Plaza', 'Imperial', 'Heritage',
  'Modern Elegance', 'Boutique Dreams', 'City Center', 'Riverside',
  'Historic Estate', 'Starlight Inn', 'Sunset Resort', 'Aurora', 'Zenith',
  'Meridian', 'Premier', 'Elite', 'Cosmopolitan', 'Metropolitan', 'Continental',
];

const amenities = [
  'Free WiFi', 'Pool', 'Gym', 'Restaurant', 'Bar', 'Spa', 'Room Service',
  'Concierge', '24h Front Desk', 'Parking', 'Conference Rooms', 'Terrace',
];

export const mockHotels: Hotel[] = Array.from({ length: 200 }, (_, i) => {
  const cityData = cities[i % cities.length];
  const nameIndex = Math.floor(i / cities.length) % hotelNames.length;
  const stars = (Math.floor(i / 10) % 3) + 3;
  const basePrice = 80 + (i % 200) * Math.random() * 300;

  return {
    id: `hotel_${i + 1}`,
    name: `${hotelNames[nameIndex]} ${cityData.city}`,
    stars,
    location: `${i % 2 === 0 ? 'City Center' : 'Near Historic District'}, ${cityData.city}`,
    city: cityData.city,
    country: cityData.country,
    image: `https://images.unsplash.com/photo-${1600000000000 + i}?w=400&h=300&fit=crop`,
    basePrice: Math.round(basePrice),
    currency: 'USD',
    amenities: amenities.slice(0, 3 + (i % 5)),
    description: `Luxurious ${stars}-star hotel in the heart of ${cityData.city}.`,
  };
});

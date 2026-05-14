export interface Flight {
  id: string;
  airline: string;
  departure: string;
  arrival: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  basePrice: number;
  currency: string;
  aircraft: string;
}

const airlines = [
  'Lufthansa', 'Air France', 'British Airways', 'KLM', 'Swiss',
  'Alitalia', 'Iberia', 'TAP Air Portugal', 'Turkish Airlines',
  'Aegean', 'Austrian', 'Czech Airlines', 'Finnair', 'Scandinavian',
];

const airports: { code: string; city: string }[] = [
  { code: 'FCO', city: 'Rome' },
  { code: 'CDG', city: 'Paris' },
  { code: 'BCN', city: 'Barcelona' },
  { code: 'TXL', city: 'Berlin' },
  { code: 'AMS', city: 'Amsterdam' },
  { code: 'PRG', city: 'Prague' },
  { code: 'VIE', city: 'Vienna' },
  { code: 'BUD', city: 'Budapest' },
  { code: 'VCE', city: 'Venice' },
  { code: 'FLR', city: 'Florence' },
  { code: 'MAD', city: 'Madrid' },
  { code: 'ATH', city: 'Athens' },
  { code: 'LIS', city: 'Lisbon' },
  { code: 'IST', city: 'Istanbul' },
  { code: 'LHR', city: 'London' },
  { code: 'DUB', city: 'Dublin' },
  { code: 'CPH', city: 'Copenhagen' },
  { code: 'ARN', city: 'Stockholm' },
  { code: 'ZRH', city: 'Zurich' },
  { code: 'GVA', city: 'Geneva' },
];

const aircraft = [
  'Boeing 787 Dreamliner',
  'Airbus A380',
  'Airbus A350',
  'Boeing 777',
  'Airbus A320',
  'Boeing 737',
];

export const mockFlights: Flight[] = Array.from({ length: 150 }, (_, i) => {
  const departure = airports[i % airports.length];
  const arrival = airports[(i + 5 + Math.floor(i / 10)) % airports.length];
  const stops = i % 6 === 0 ? 2 : i % 3 === 0 ? 1 : 0;
  const duration = stops === 0 ? `${4 + (i % 8)}h ${Math.floor(Math.random() * 60)}m` : `${6 + stops + (i % 6)}h ${Math.floor(Math.random() * 60)}m`;
  const basePrice = 150 + (i % 300) + Math.random() * 400;

  // תיקון השגיאה: המרת המספר למחרוזת לפני השימוש ב-padStart
  const depHour = String(8 + (i % 14)).padStart(2, '0');
  const depMin = String(i % 60).padStart(2, '0');
  
  const arrHour = String((12 + (i % 12)) % 24).padStart(2, '0');
  const arrMin = String((i + 30) % 60).padStart(2, '0');

  return {
    id: `flight_${i + 1}`,
    airline: airlines[i % airlines.length],
    departure: departure.code,
    arrival: arrival.code,
    departureTime: `${depHour}:${depMin}`,
    arrivalTime: `${arrHour}:${arrMin}`,
    duration,
    stops,
    basePrice: Math.round(basePrice),
    currency: 'USD',
    aircraft: aircraft[i % aircraft.length],
  };
});
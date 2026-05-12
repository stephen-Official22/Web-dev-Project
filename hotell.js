// ===== ROOM DATA =====
const ROOMS = [
  {
    id: 'single-01',
    name: 'Classic Single',
    type: 'Single',
    price: 89,
    description: 'An elegant retreat for the solo traveller, featuring a plush queen bed, refined city views, and bespoke amenities curated for your comfort.',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    amenities: ['🛏️ Queen Bed', '📶 High-Speed WiFi', '🌇 City View', '🛁 En-Suite Bath'],
    badge: 'Best Value',
    maxGuests: 1,
    size: '28 m²'
  },
  {
    id: 'double-01',
    name: 'Superior Double',
    type: 'Double',
    price: 149,
    description: 'Spacious double quarters with a king-size bed, premium linen, rain-shower, and curated minibar — perfect for couples or extended stays.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
    amenities: ['🛏️ King Bed', '📶 High-Speed WiFi', '🚿 Rain Shower', '🍷 Minibar'],
    badge: 'Popular',
    maxGuests: 2,
    size: '42 m²'
  },
  {
    id: 'deluxe-01',
    name: 'Deluxe King',
    type: 'Deluxe',
    price: 229,
    description: 'Expansive interiors draped in warm tones, a panoramic balcony overlooking the city skyline, a soaking tub, and dedicated concierge service.',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    amenities: ['🛏️ King Bed', '🏙️ Panoramic View', '🛁 Soaking Tub', '🎩 Concierge'],
    badge: 'Recommended',
    maxGuests: 2,
    size: '58 m²'
  },
  {
    id: 'suite-01',
    name: 'Presidential Suite',
    type: 'Suite',
    price: 499,
    description: 'The pinnacle of hospitality: a two-room suite with a private butler, private terrace jacuzzi, grand piano lounge, and 24-hour room service.',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
    amenities: ['🛏️ Super-King', '🛁 Private Jacuzzi', '🎹 Grand Piano', '🍽️ Butler Service'],
    badge: 'Luxury',
    maxGuests: 4,
    size: '120 m²'
  },
  {
    id: 'double-02',
    name: 'Garden Double',
    type: 'Double',
    price: 169,
    description: 'Wake up to a private garden terrace and birdsong. A double king room with flooring in travertine and walls lined in hand-painted botanicals.',
    image: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&q=80',
    amenities: ['🛏️ King Bed', '🌿 Garden Terrace', '☕ Nespresso', '📶 WiFi'],
    badge: '',
    maxGuests: 2,
    size: '48 m²'
  },
  {
    id: 'suite-02',
    name: 'Penthouse Suite',
    type: 'Suite',
    price: 699,
    description: 'Floor-to-ceiling glass envelops a 360° city panorama. Private entrance, helipad transfers, in-suite spa, and personal chef upon request.',
    image: 'https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800&q=80',
    amenities: ['🛏️ Super-King', '🏙️ 360° Panorama', '🧖 Private Spa', '👨‍🍳 Personal Chef'],
    badge: 'Exclusive',
    maxGuests: 6,
    size: '250 m²'
  }
];

// ===== LOCAL STORAGE HELPERS =====
const STORAGE_KEYS = { bookings: 'bookings', transactions: 'transactions' };

function saveToLocalStorage(key, data) {
  try {
    localStorage.setItem(STORAGE_KEYS[key] || key, JSON.stringify(data));
    return true;
  } catch (e) {
    console.error('Storage error:', e);
    return false;
  }
}

function loadFromLocalStorage(key) {
  try {
    const data = localStorage.getItem(STORAGE_KEYS[key] || key);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

function loadBookings() { return loadFromLocalStorage('bookings'); }
function loadTransactions() { return loadFromLocalStorage('transactions'); }

// ===== ID GENERATORS =====
function generateId(prefix) {
  return prefix + '-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2,4).toUpperCase();
}

// ===== PRICE CALCULATOR =====
function calculatePrice(roomId, checkIn, checkOut) {
  const room = ROOMS.find(r => r.id === roomId);
  if (!room || !checkIn || !checkOut) return { nights: 0, total: 0, pricePerNight: 0 };
  const d1 = new Date(checkIn), d2 = new Date(checkOut);
  const nights = Math.max(0, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)));
  return { nights, total: nights * room.price, pricePerNight: room.price };
}

// ===== CREATE BOOKING =====
function createBooking(formData) {
  const bookings = loadBookings();
  const transactions = loadTransactions();
  const bookingId = generateId('BK');
  const txId = generateId('TX');
  const room = ROOMS.find(r => r.id === formData.roomId);
  const { nights, total } = calculatePrice(formData.roomId, formData.checkIn, formData.checkOut);

  const booking = {
    id: bookingId,
    name: formData.name,
    email: formData.email,
    phone: formData.phone,
    roomId: formData.roomId,
    roomName: room.name,
    roomType: room.type,
    roomImage: room.image,
    checkIn: formData.checkIn,
    checkOut: formData.checkOut,
    nights,
    total,
    status: 'Pending',
    createdAt: new Date().toISOString()
  }}
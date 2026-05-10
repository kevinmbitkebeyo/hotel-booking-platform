// Sample data for development and testing
// Replace with actual API calls in production

export const sampleRooms = [
  {
    id: '1',
    name: 'Deluxe Suite',
    description: 'A luxurious suite with premium amenities and stunning views.',
    price: 299,
    capacity: 2,
    amenities: ['WiFi', 'AC', 'Coffee'],
    images: ['/images/room-1.jpg'],
    roomTypeId: '1',
    roomType: { id: '1', name: 'Suite', description: 'Luxury suites' },
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Presidential Room',
    description: 'The ultimate luxury experience with exclusive features.',
    price: 599,
    capacity: 4,
    amenities: ['WiFi', 'AC', 'Coffee'],
    images: ['/images/room-2.jpg'],
    roomTypeId: '2',
    roomType: { id: '2', name: 'Penthouse', description: 'Premium penthouse rooms' },
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Ocean View Room',
    description: 'Beautiful oceanfront room with private balcony.',
    price: 399,
    capacity: 2,
    amenities: ['WiFi', 'AC', 'Coffee'],
    images: ['/images/room-3.jpg'],
    roomTypeId: '1',
    roomType: { id: '1', name: 'Suite', description: 'Luxury suites' },
    createdAt: new Date().toISOString(),
  },
]

export const sampleRoomTypes = [
  {
    id: '1',
    name: 'Standard Suite',
    description: 'Comfortable and spacious suites perfect for couples or small families',
  },
  {
    id: '2',
    name: 'Deluxe Penthouse',
    description: 'Top-floor luxury rooms with panoramic views and exclusive amenities',
  },
  {
    id: '3',
    name: 'Budget Room',
    description: 'Affordable rooms with essential amenities for budget-conscious travelers',
  },
]

export const sampleBookings = [
  {
    id: '1',
    userId: 'user1',
    roomId: '1',
    room: sampleRooms[0],
    checkIn: '2024-02-15',
    checkOut: '2024-02-18',
    numberOfGuests: 2,
    totalPrice: 897,
    status: 'confirmed' as const,
    paymentStatus: 'paid' as const,
    createdAt: new Date().toISOString(),
  },
]

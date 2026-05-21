const availableTaxis = [
  { id: 'TX100', driver: 'Alice', vehicle: 'Toyota Prius', status: 'available' },
  { id: 'TX101', driver: 'Boris', vehicle: 'Hyundai Sonata', status: 'available' },
  { id: 'TX102', driver: 'Carla', vehicle: 'Honda Civic', status: 'available' }
];

const bookings = [];

export const getAvailableTaxis = (req, res) => {
  res.json({ availableTaxis });
};

export const bookTaxi = (req, res) => {
  const { passengerName, pickupLocation, destination } = req.body;

  if (!passengerName || !pickupLocation || !destination) {
    return res.status(400).json({
      error: 'passengerName, pickupLocation, and destination are required.'
    });
  }

  const booking = {
    id: `BK-${Date.now()}`,
    passengerName,
    pickupLocation,
    destination,
    status: 'confirmed',
    createdAt: new Date().toISOString()
  };

  bookings.push(booking);

  res.status(201).json({ booking });
};

export const getBookings = (req, res) => {
  res.json({ bookings });
};

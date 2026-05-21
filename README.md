# taxiapp

Taxi booking API backend for a simple ride-hailing service.

## Setup

1. Install dependencies

```bash
npm install
```

2. Run the app

```bash
npm run dev
```

## API Endpoints

- `GET /` - health check
- `GET /api/taxis` - list available taxis
- `POST /api/taxis/book` - create a taxi booking
- `GET /api/taxis/bookings` - list bookings

## Example Booking Payload

```json
{
  "passengerName": "John Doe",
  "pickupLocation": "Downtown",
  "destination": "Airport"
}
```

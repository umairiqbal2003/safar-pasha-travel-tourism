# Safar Pasha – Travel Beyond Boundaries

A Pakistan-focused travel and tourism website built with HTML, CSS, JavaScript, Node.js, Express.js, EJS, and MongoDB.

## Features

- Home page
- Travel reservation section
  - Flights
  - Bus tickets
  - Car rentals
- Tourism section
  - Hotels
  - Tour packages
- Customer portal
  - Signup/login
  - Book hotels
  - Book packages
  - Reserve travel tickets
  - View booking status
- Admin portal
  - Manage packages
  - Manage transport
  - Update booking status
  - View system statistics
- Hotel owner portal
  - Add hotels
  - View hotel bookings
- Safar AI chatbot
  - Rule-based chatbot for Pakistan travel questions

## Technologies

- Frontend: HTML, CSS, JavaScript, EJS
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Authentication: Session-based login

## Setup

1. Open the project in VS Code.

2. Open terminal and run:

```bash
npm install
```

3. Create `.env` file by copying `.env.example`.

4. Start MongoDB locally.

5. Insert sample data:

```bash
npm run seed
```

6. Start the project:

```bash
npm run dev
```

7. Open browser:

```text
http://localhost:5000
```

## Demo Login Accounts

Admin:

```text
admin@safarpasha.com
123456
```

Hotel Owner:

```text
hotel@safarpasha.com
123456
```

Customer:

```text
customer@safarpasha.com
123456
```

## Important note

This is a professional starter academic project. Payment gateway, real flight APIs, real hotel APIs, and real AI APIs can be added later.


## Updated Pakistan Data

This updated version includes 8 hotels, 8 packages, 12 flight/bus/car records, and offline SVG images in public/images. After replacing files, run `npm run seed` again.


## Professional photo version

This version uses real online photo images from Unsplash Source for:

- Front page banner
- Pakistan destination photo strip
- Hotels
- Tour packages
- Flights
- Buses
- Cars and jeeps

After opening the project, run:

```bash
npm run seed
```

This refreshes MongoDB with the professional photo image links.

Note: The images are loaded from the internet, so keep your internet connection on when viewing the website.


## Local Image Fix Version

This version does not depend on broken online image links. All banner, destination, hotel, package, flight, bus, car, and jeep images are stored locally inside `public/images`.

After replacing the project, run:

```bash
npm run seed
```

This updates MongoDB records so the cards use the local image paths.


## Realistic Image Update

This version replaces the cartoon placeholder artwork with realistic local JPG images for the homepage banner, destinations, packages, hotels, flights, buses, and cars/jeeps.


## Modern UI Update

This version includes a more professional modern design:

- Homepage hero image slider
- Auto-changing banner slides
- Destination carousel slider
- Scroll reveal animations
- Animated cards
- Professional hover effects
- Modern glass-style navbar
- Better package, hotel, and transport pages
- Loading animation
- Improved responsive mobile layout

## Professional AI Chatbot Update

This version includes an upgraded Safar Pasha chatbot:

- Professional assistant UI
- Typing indicator animation
- Quick reply buttons
- User name recognition, for example: `My name is Ali`
- Personalized replies using the user's name
- Dynamic answers from MongoDB data for hotels, packages, and transport
- Website guidance for Customer Portal, Admin Portal, and Hotel Owner Portal
- Booking process explanation
- Pricing guidance
- Contact/support guidance

The chatbot is rule-based and database-aware, so it works without a paid AI API. A real OpenAI/ChatGPT API can be integrated later if needed.


## Reservation Tracking Update

This version includes a public reservation tracking system:

- Every booking automatically receives a unique tracking ID such as `SP-20260607-A1B2C3`.
- Customer dashboard shows the tracking ID for each reservation.
- Public `/track` page allows customers to enter a tracking ID and view reservation status without login.
- Admin and hotel-owner dashboards also show tracking IDs.
- Chatbot can guide users about tracking reservations.


## One Trip Tracking ID Update

This version uses one Trip Tracking ID for the customer trip. If the customer books a hotel, package, flight, bus, car, or jeep, all reservations are grouped under the same Trip Tracking ID. The public `/track` page shows all reservations linked to that one ID without requiring login.

Important: run `npm run seed` after installing this version, because the old single-booking tracking index is removed by refreshing the database.


## Payment System Update

This version includes a demo card payment system:

- Bookings are created as unpaid and pending.
- Customer is redirected to a card payment page after reservation.
- One Trip Tracking ID can include hotel, package, flight, bus, car, and jeep reservations.
- Paying once confirms all unpaid reservations under the same Trip Tracking ID.
- Payment reference, card last 4 digits, payment status, and paid date are saved in MongoDB.
- Public tracking page shows reservation status and payment status.

Note: This is a simulated academic card payment system. For real deployment, integrate a licensed gateway such as Stripe, PayFast, or another payment provider.

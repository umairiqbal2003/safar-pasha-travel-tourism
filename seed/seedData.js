require('dotenv').config();

const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');
const Hotel = require('../models/Hotel');
const Package = require('../models/Package');
const Transport = require('../models/Transport');
const Booking = require('../models/Booking');

const seed = async () => {
  try {
    await connectDB();

    await require('mongoose').connection.dropDatabase();

    const password = await bcrypt.hash('123456', 10);

    await User.create({
      name: 'Admin Safar Pasha',
      email: 'admin@safarpasha.com',
      password,
      role: 'admin',
      city: 'Karachi'
    });

    const hotelOwner = await User.create({
      name: 'Hotel Owner',
      email: 'hotel@safarpasha.com',
      password,
      role: 'hotelOwner',
      city: 'Lahore'
    });

    await User.create({
      name: 'Customer Demo',
      email: 'customer@safarpasha.com',
      password,
      role: 'customer',
      city: 'Karachi'
    });

    await Hotel.insertMany([
      {
        owner: hotelOwner._id,
        name: 'Hunza Serena Style Hotel',
        city: 'Hunza',
        location: 'Karimabad',
        pricePerNight: 14500,
        roomsAvailable: 12,
        rating: 4.8,
        image: '/images/hotels/hunza-view.jpg',
        description: 'Premium mountain-view stay for Hunza, Karimabad, Altit Fort, and Attabad Lake tours.',
        amenities: ['WiFi', 'Breakfast', 'Heating', 'Mountain View']
      },
      {
        owner: hotelOwner._id,
        name: 'Lahore Heritage Grand Hotel',
        city: 'Lahore',
        location: 'Near Food Street',
        pricePerNight: 10500,
        roomsAvailable: 20,
        rating: 4.6,
        image: '/images/hotels/lahore-heritage.jpg',
        description: 'Comfortable heritage-style stay near Badshahi Mosque, Lahore Fort, and Food Street.',
        amenities: ['WiFi', 'AC', 'Restaurant', 'Parking']
      },
      {
        owner: hotelOwner._id,
        name: 'Karachi Sea View Hotel',
        city: 'Karachi',
        location: 'Clifton',
        pricePerNight: 12000,
        roomsAvailable: 18,
        rating: 4.5,
        image: '/images/hotels/karachi-sea.jpg',
        description: 'Modern hotel near Clifton Beach, Dolmen Mall, Sea View, and city food spots.',
        amenities: ['WiFi', 'AC', 'Parking', 'Restaurant']
      },
      {
        owner: hotelOwner._id,
        name: 'Skardu Lake Resort',
        city: 'Skardu',
        location: 'Near Shangrila',
        pricePerNight: 16500,
        roomsAvailable: 15,
        rating: 4.9,
        image: '/images/hotels/skardu-palace.jpg',
        description: 'Resort experience for Shangrila, Deosai, Shigar Fort, and Katpana Desert trips.',
        amenities: ['WiFi', 'Breakfast', 'Heating', 'Tour Desk']
      },
      {
        owner: hotelOwner._id,
        name: 'Islamabad Executive Hotel',
        city: 'Islamabad',
        location: 'Blue Area',
        pricePerNight: 13500,
        roomsAvailable: 25,
        rating: 4.7,
        image: '/images/hotels/islamabad-grand.jpg',
        description: 'Business and family hotel close to Faisal Mosque, Daman-e-Koh, and city attractions.',
        amenities: ['WiFi', 'AC', 'Breakfast', 'Conference Room']
      },
      {
        owner: hotelOwner._id,
        name: 'Murree Hills Lodge',
        city: 'Murree',
        location: 'Mall Road',
        pricePerNight: 8800,
        roomsAvailable: 16,
        rating: 4.3,
        image: '/images/hotels/murree-hills.jpg',
        description: 'Cozy lodge for weekend family trips in the hills of Murree.',
        amenities: ['WiFi', 'Heating', 'Parking', 'Room Service']
      },
      {
        owner: hotelOwner._id,
        name: 'Swat River View Hotel',
        city: 'Swat',
        location: 'Mingora',
        pricePerNight: 9800,
        roomsAvailable: 14,
        rating: 4.5,
        image: '/images/hotels/swat-river.jpg',
        description: 'Peaceful hotel near river views and Swat valley attractions.',
        amenities: ['WiFi', 'Breakfast', 'Family Rooms', 'Tour Guide']
      },
      {
        owner: hotelOwner._id,
        name: 'Naran Lake View Resort',
        city: 'Naran',
        location: 'Main Bazaar',
        pricePerNight: 11500,
        roomsAvailable: 18,
        rating: 4.5,
        image: '/images/hotels/naran-lake.jpg',
        description: 'Family resort for Naran, Kaghan, and Saif-ul-Malook trips.',
        amenities: ['WiFi', 'Heating', 'Breakfast', 'Jeep Booking']
      }
    ]);

    await Package.insertMany([
      {
        title: 'Hunza Valley Adventure',
        city: 'Hunza',
        duration: '5 Days / 4 Nights',
        price: 65000,
        image: '/images/packages/hunza.jpg',
        description: 'Explore Karimabad, Altit Fort, Baltit Fort, Attabad Lake, and Passu Cones.',
        includes: ['Hotel', 'Transport', 'Tour Guide', 'Breakfast']
      },
      {
        title: 'Lahore Historical Tour',
        city: 'Lahore',
        duration: '3 Days / 2 Nights',
        price: 28000,
        image: '/images/packages/lahore.jpg',
        description: 'Visit Badshahi Mosque, Lahore Fort, Food Street, Shalimar Garden, and Wagah Border.',
        includes: ['Hotel', 'City Transport', 'Tour Guide']
      },
      {
        title: 'Skardu Nature Escape',
        city: 'Skardu',
        duration: '6 Days / 5 Nights',
        price: 85000,
        image: '/images/packages/skardu.jpg',
        description: 'Visit Shangrila, Deosai, Shigar Fort, Katpana Desert, and beautiful lakes.',
        includes: ['Hotel', 'Jeep', 'Tour Guide', 'Breakfast']
      },
      {
        title: 'Swat Valley Family Tour',
        city: 'Swat',
        duration: '4 Days / 3 Nights',
        price: 48000,
        image: '/images/packages/swat.jpg',
        description: 'Explore Mingora, Malam Jabba, Kalam, Bahrain, and scenic river views.',
        includes: ['Hotel', 'Transport', 'Breakfast', 'Tour Guide']
      },
      {
        title: 'Naran Kaghan Trip',
        city: 'Naran',
        duration: '4 Days / 3 Nights',
        price: 52000,
        image: '/images/packages/naran.jpg',
        description: 'Visit Naran, Kaghan, Saif-ul-Malook Lake, and Babusar Top.',
        includes: ['Hotel', 'Jeep Ride', 'Breakfast', 'Guide']
      },
      {
        title: 'Karachi City & Sea Tour',
        city: 'Karachi',
        duration: '2 Days / 1 Night',
        price: 22000,
        image: '/images/packages/karachi.jpg',
        description: 'Visit Clifton Beach, Mazar-e-Quaid, Port Grand, Burns Road, and shopping areas.',
        includes: ['Hotel', 'City Transport', 'Food Tour']
      },
      {
        title: 'Murree Hills Weekend',
        city: 'Murree',
        duration: '2 Days / 1 Night',
        price: 25000,
        image: '/images/packages/murree.jpg',
        description: 'Enjoy Mall Road, Patriata chair lift, Kashmir Point, and family sightseeing.',
        includes: ['Hotel', 'Transport', 'Guide']
      },
      {
        title: 'Islamabad Capital Tour',
        city: 'Islamabad',
        duration: '2 Days / 1 Night',
        price: 24000,
        image: '/images/packages/islamabad.jpg',
        description: 'Visit Faisal Mosque, Pakistan Monument, Daman-e-Koh, Lake View Park, and Monal area.',
        includes: ['Hotel', 'City Transport', 'Tour Guide']
      }
    ]);

    await Transport.insertMany([
      {
        type: 'flight',
        from: 'Karachi',
        to: 'Islamabad',
        company: 'PIA',
        departureTime: '10:30 AM',
        price: 28000,
        seatsAvailable: 30,
        image: '/images/transport/pia.jpg'
      },
      {
        type: 'flight',
        from: 'Lahore',
        to: 'Karachi',
        company: 'Airblue',
        departureTime: '02:15 PM',
        price: 26000,
        seatsAvailable: 24,
        image: '/images/transport/airblue.jpg'
      },
      {
        type: 'flight',
        from: 'Islamabad',
        to: 'Skardu',
        company: 'PIA Mountain Flight',
        departureTime: '07:40 AM',
        price: 32000,
        seatsAvailable: 18,
        image: '/images/transport/pia.jpg'
      },
      {
        type: 'flight',
        from: 'Karachi',
        to: 'Lahore',
        company: 'SereneAir',
        departureTime: '06:20 PM',
        price: 24500,
        seatsAvailable: 22,
        image: '/images/transport/serene.jpg'
      },
      {
        type: 'bus',
        from: 'Lahore',
        to: 'Murree',
        company: 'Daewoo Express',
        departureTime: '08:00 AM',
        price: 4500,
        seatsAvailable: 35,
        image: '/images/transport/daewoo.jpg'
      },
      {
        type: 'bus',
        from: 'Karachi',
        to: 'Lahore',
        company: 'Faisal Movers',
        departureTime: '09:30 PM',
        price: 8500,
        seatsAvailable: 40,
        image: '/images/transport/faisal.jpg'
      },
      {
        type: 'bus',
        from: 'Islamabad',
        to: 'Swat',
        company: 'Daewoo Express',
        departureTime: '07:00 AM',
        price: 5200,
        seatsAvailable: 32,
        image: '/images/transport/daewoo.jpg'
      },
      {
        type: 'bus',
        from: 'Rawalpindi',
        to: 'Naran',
        company: 'Faisal Movers',
        departureTime: '10:00 PM',
        price: 6200,
        seatsAvailable: 28,
        image: '/images/transport/faisal.jpg'
      },
      {
        type: 'car',
        from: 'Islamabad',
        to: 'Hunza',
        company: 'Safar Pasha Private Car',
        departureTime: 'Flexible',
        price: 45000,
        seatsAvailable: 4,
        image: '/images/transport/car.jpg'
      },
      {
        type: 'car',
        from: 'Skardu',
        to: 'Deosai',
        company: 'Northern Jeep Service',
        departureTime: '08:00 AM',
        price: 28000,
        seatsAvailable: 5,
        image: '/images/transport/jeep.jpg'
      },
      {
        type: 'car',
        from: 'Naran',
        to: 'Saif-ul-Malook',
        company: 'Naran Jeep Rental',
        departureTime: 'Flexible',
        price: 12000,
        seatsAvailable: 5,
        image: '/images/transport/jeep.jpg'
      },
      {
        type: 'car',
        from: 'Lahore',
        to: 'Islamabad',
        company: 'Safar Pasha Family Car',
        departureTime: 'Flexible',
        price: 30000,
        seatsAvailable: 4,
        image: '/images/transport/car.jpg'
      }
    ]);

    console.log('Professional photo data inserted successfully.');
    console.log('Demo accounts:');
    console.log('Admin: admin@safarpasha.com / 123456');
    console.log('Hotel Owner: hotel@safarpasha.com / 123456');
    console.log('Customer: customer@safarpasha.com / 123456');

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seed();

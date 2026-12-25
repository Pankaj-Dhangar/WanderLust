
const sampleListings = [

    // ================= ROOMS (1-5) =================

    {
        title: "Cozy Mountain Room",
        description: "A comfortable room with beautiful views of the surrounding mountains.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32" },
        price: 2500,
        location: "Manali",
        country: "India",
        category: "Rooms",
        geometry: { type: "Point", coordinates: [77.1892, 32.2432] }
    },
    {
        title: "Luxury City Apartment",
        description: "Modern apartment with elegant interiors and premium facilities.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267" },
        price: 4500,
        location: "Mumbai",
        country: "India",
        category: "Rooms",
        geometry: { type: "Point", coordinates: [72.8777, 19.0760] }
    },
    {
        title: "Royal Heritage Room",
        description: "Traditional Rajasthani interiors with modern comfort.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace" },
        price: 3200,
        location: "Jaipur",
        country: "India",
        category: "Rooms",
        geometry: { type: "Point", coordinates: [75.7873, 26.9124] }
    },
    {
        title: "Beachside Private Room",
        description: "A peaceful private room close to beautiful sandy beaches.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85" },
        price: 3500,
        location: "Candolim",
        country: "India",
        category: "Rooms",
        geometry: { type: "Point", coordinates: [73.7629, 15.5180] }
    },
    {
        title: "Modern Studio Stay",
        description: "Fully furnished studio apartment ideal for short vacations.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0" },
        price: 2800,
        location: "Pune",
        country: "India",
        category: "Rooms",
        geometry: { type: "Point", coordinates: [73.8567, 18.5204] }
    },

    // ================= MOUNTAINS (6-10) =================

    {
        title: "Himalayan Paradise",
        description: "Enjoy breathtaking mountain views and a peaceful natural atmosphere.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b" },
        price: 5500,
        location: "Kasol",
        country: "India",
        category: "Mountains",
        geometry: { type: "Point", coordinates: [77.3152, 32.0099] }
    },
    {
        title: "Snow Valley Retreat",
        description: "A beautiful stay surrounded by snow-covered peaks and pine forests.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1519681393784-d120267933ba" },
        price: 6500,
        location: "Gulmarg",
        country: "India",
        category: "Mountains",
        geometry: { type: "Point", coordinates: [74.3805, 34.0484] }
    },
    {
        title: "Mountain Escape Cottage",
        description: "A cozy cottage overlooking the spectacular Himalayan landscape.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8" },
        price: 4800,
        location: "Srinagar",
        country: "India",
        category: "Mountains",
        geometry: { type: "Point", coordinates: [74.7973, 34.0837] }
    },
    {
        title: "Alpine Peak Lodge",
        description: "Experience a relaxing mountain holiday in the Swiss Alps.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739" },
        price: 12000,
        location: "Swiss Alps",
        country: "Switzerland",
        category: "Mountains",
        geometry: { type: "Point", coordinates: [8.2275, 46.8182] }
    },
    {
        title: "Ladakh Mountain Camp",
        description: "Discover breathtaking Himalayan scenery and peaceful surroundings.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1500534623283-312aade485b7" },
        price: 7000,
        location: "Ladakh",
        country: "India",
        category: "Mountains",
        geometry: { type: "Point", coordinates: [77.5619, 34.1526] }
    },

    // ================= CASTLES & PALACES (11-15) =================

    {
        title: "Royal Lake Palace",
        description: "Experience royal hospitality in a magnificent palace overlooking Lake Pichola.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a" },
        price: 15000,
        location: "Udaipur",
        country: "India",
        category: "Castles & Palaces",
        geometry: { type: "Point", coordinates: [73.7125, 24.5854] }
    },
    {
        title: "Desert Royal Haveli",
        description: "Traditional architecture and luxurious interiors in the heart of Rajasthan.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0" },
        price: 8500,
        location: "Jodhpur",
        country: "India",
        category: "Castles & Palaces",
        geometry: { type: "Point", coordinates: [73.0243, 26.2389] }
    },
    {
        title: "Pink City Palace Stay",
        description: "A heritage-inspired stay with beautiful courtyards and royal decor.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1566073771259-6a8506099945" },
        price: 11000,
        location: "Jaipur",
        country: "India",
        category: "Castles & Palaces",
        geometry: { type: "Point", coordinates: [75.8267, 26.9258] }
    },
    {
        title: "Scottish Castle Retreat",
        description: "Stay in a historic castle surrounded by beautiful countryside.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1520637836862-4d197d17c40a" },
        price: 18000,
        location: "Edinburgh",
        country: "Scotland",
        category: "Castles & Palaces",
        geometry: { type: "Point", coordinates: [-3.1883, 55.9533] }
    },
    {
        title: "Golden Desert Palace",
        description: "Enjoy a royal experience near the beautiful golden sand dunes.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a" },
        price: 9500,
        location: "Jaisalmer",
        country: "India",
        category: "Castles & Palaces",
        geometry: { type: "Point", coordinates: [70.9083, 26.9157] }
    },

    // ================= HILL STATIONS (16-20) =================

    {
        title: "Misty Hills Cottage",
        description: "Relax in a peaceful cottage surrounded by lush green hills.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8" },
        price: 4000,
        location: "Lonavala",
        country: "India",
        category: "Hill Stations",
        geometry: { type: "Point", coordinates: [73.4062, 18.7557] }
    },
    {
        title: "Valley View Retreat",
        description: "Wake up to beautiful valley views and refreshing mountain air.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
        price: 4500,
        location: "Mahabaleshwar",
        country: "India",
        category: "Hill Stations",
        geometry: { type: "Point", coordinates: [73.6580, 17.9307] }
    },
    {
        title: "Tea Garden Villa",
        description: "A charming property surrounded by green tea plantations.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1472396961693-142e6e269027" },
        price: 5000,
        location: "Munnar",
        country: "India",
        category: "Hill Stations",
        geometry: { type: "Point", coordinates: [77.0595, 10.0889] }
    },
    {
        title: "Cloud View Homestay",
        description: "Enjoy cool weather and peaceful views in the beautiful Nilgiri Hills.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739" },
        price: 3800,
        location: "Ooty",
        country: "India",
        category: "Hill Stations",
        geometry: { type: "Point", coordinates: [76.6932, 11.4064] }
    },
    {
        title: "Pine Forest Cottage",
        description: "A relaxing cottage surrounded by pine trees and scenic landscapes.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1500534623283-312aade485b7" },
        price: 4200,
        location: "Darjeeling",
        country: "India",
        category: "Hill Stations",
        geometry: { type: "Point", coordinates: [88.2636, 27.0410] }
    },

    // ================= CAMPING (21-25) =================

    {
        title: "Lakeside Tent Experience",
        description: "Spend a peaceful night camping beside a beautiful lake.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d" },
        price: 1800,
        location: "Pawna Lake",
        country: "India",
        category: "Camping",
        geometry: { type: "Point", coordinates: [73.4967, 18.6675] }
    },
    {
        title: "Riverside Adventure Camp",
        description: "Enjoy outdoor adventures and camping beside the Ganges.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7" },
        price: 2200,
        location: "Rishikesh",
        country: "India",
        category: "Camping",
        geometry: { type: "Point", coordinates: [78.2676, 30.0869] }
    },
    {
        title: "Forest Night Camping",
        description: "Experience bonfires and beautiful nights under the stars.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d" },
        price: 2000,
        location: "Coorg",
        country: "India",
        category: "Camping",
        geometry: { type: "Point", coordinates: [75.7382, 12.3375] }
    },
    {
        title: "Golden Dunes Desert Camp",
        description: "Enjoy a memorable desert camping experience under the night sky.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7" },
        price: 2800,
        location: "Jaisalmer",
        country: "India",
        category: "Camping",
        geometry: { type: "Point", coordinates: [70.9200, 26.9500] }
    },
    {
        title: "Kasol Riverside Camp",
        description: "A peaceful camping destination surrounded by forests and mountains.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d" },
        price: 1900,
        location: "Kasol",
        country: "India",
        category: "Camping",
        geometry: { type: "Point", coordinates: [77.3250, 32.0150] }
    },

    // ================= BEACHES (26-30) =================

    {
        title: "Tropical Beach House",
        description: "Wake up to ocean breezes and beautiful sandy beaches.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2" },
        price: 6500,
        location: "Baga Beach",
        country: "India",
        category: "Beaches",
        geometry: { type: "Point", coordinates: [73.7537, 15.5553] }
    },
    {
        title: "Ocean Paradise Villa",
        description: "A tropical escape with beautiful blue water and stunning sea views.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
        price: 16000,
        location: "Maldives",
        country: "Maldives",
        category: "Beaches",
        geometry: { type: "Point", coordinates: [73.5093, 4.1755] }
    },
    {
        title: "Coastal Sunset Retreat",
        description: "Enjoy beautiful sunsets and a relaxing beachside atmosphere.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2" },
        price: 5500,
        location: "Alibaug",
        country: "India",
        category: "Beaches",
        geometry: { type: "Point", coordinates: [72.8720, 18.6414] }
    },
    {
        title: "Seaside Paradise Stay",
        description: "A relaxing coastal escape near the beautiful beaches of Karnataka.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
        price: 4800,
        location: "Gokarna",
        country: "India",
        category: "Beaches",
        geometry: { type: "Point", coordinates: [74.3188, 14.5479] }
    },
    {
        title: "Bali Ocean View Villa",
        description: "A tropical luxury villa with breathtaking views of the Indian Ocean.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2" },
        price: 11000,
        location: "Bali",
        country: "Indonesia",
        category: "Beaches",
        geometry: { type: "Point", coordinates: [115.1889, -8.4095] }
    },

    // ================= FARMS (31-35) =================

    {
        title: "Green Valley Farmhouse",
        description: "Enjoy a peaceful countryside stay surrounded by greenery.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef" },
        price: 4500,
        location: "Nashik",
        country: "India",
        category: "Farms",
        geometry: { type: "Point", coordinates: [73.7898, 19.9975] }
    },
    {
        title: "Organic Farm Retreat",
        description: "Experience countryside living and fresh farm-grown produce.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef" },
        price: 3500,
        location: "Satara",
        country: "India",
        category: "Farms",
        geometry: { type: "Point", coordinates: [74.0007, 17.6805] }
    },
    {
        title: "Rustic Farm Villa",
        description: "A spacious countryside villa with gardens and open green spaces.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8" },
        price: 6000,
        location: "Pune",
        country: "India",
        category: "Farms",
        geometry: { type: "Point", coordinates: [73.9000, 18.6000] }
    },
    {
        title: "Sunrise Countryside Stay",
        description: "Relax in a traditional farmhouse with beautiful rural scenery.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef" },
        price: 4200,
        location: "Kolhapur",
        country: "India",
        category: "Farms",
        geometry: { type: "Point", coordinates: [74.2433, 16.7050] }
    },
    {
        title: "Peaceful Village Farm",
        description: "A quiet village escape with fresh air and natural surroundings.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8" },
        price: 3800,
        location: "Alibaug",
        country: "India",
        category: "Farms",
        geometry: { type: "Point", coordinates: [72.8900, 18.6500] }
    },

    // ================= ICONIC CITIES (36-40) =================

    {
        title: "Manhattan Skyline Apartment",
        description: "A stylish city apartment close to the famous New York attractions.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2" },
        price: 14000,
        location: "New York",
        country: "USA",
        category: "Iconic Cities",
        geometry: { type: "Point", coordinates: [-74.0060, 40.7128] }
    },
    {
        title: "Romantic Paris Apartment",
        description: "Experience the charm of Paris from a beautiful city apartment.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a" },
        price: 12500,
        location: "Paris",
        country: "France",
        category: "Iconic Cities",
        geometry: { type: "Point", coordinates: [2.3522, 48.8566] }
    },
    {
        title: "London City Residence",
        description: "A modern residence close to London's famous landmarks.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad" },
        price: 15000,
        location: "London",
        country: "United Kingdom",
        category: "Iconic Cities",
        geometry: { type: "Point", coordinates: [-0.1276, 51.5072] }
    },
    {
        title: "Tokyo Urban Escape",
        description: "Discover Japanese city life in a comfortable modern apartment.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf" },
        price: 9500,
        location: "Tokyo",
        country: "Japan",
        category: "Iconic Cities",
        geometry: { type: "Point", coordinates: [139.6917, 35.6895] }
    },
    {
        title: "Dubai Skyline Luxury Stay",
        description: "Enjoy spectacular skyline views and modern city living.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c" },
        price: 16000,
        location: "Dubai",
        country: "UAE",
        category: "Iconic Cities",
        geometry: { type: "Point", coordinates: [55.2708, 25.2048] }
    },

    // ================= HERITAGE SITES (41-45) =================

    {
        title: "Taj Mahal Heritage Retreat",
        description: "Explore the beauty and history of the iconic Taj Mahal.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1564507592333-c60657eea523" },
        price: 5000,
        location: "Agra",
        country: "India",
        category: "Heritage Sites",
        geometry: { type: "Point", coordinates: [78.0081, 27.1767] }
    },
    {
        title: "Ancient Hampi Stay",
        description: "Discover ancient temples and the historic ruins of Hampi.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81" },
        price: 3500,
        location: "Hampi",
        country: "India",
        category: "Heritage Sites",
        geometry: { type: "Point", coordinates: [76.4600, 15.3350] }
    },
    {
        title: "Spiritual Varanasi Residence",
        description: "Experience the culture and heritage of the holy city of Varanasi.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc" },
        price: 3000,
        location: "Varanasi",
        country: "India",
        category: "Heritage Sites",
        geometry: { type: "Point", coordinates: [82.9739, 25.3176] }
    },
    {
        title: "Ancient Cave Heritage Stay",
        description: "Explore the remarkable ancient cave architecture and Indian history.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81" },
        price: 4000,
        location: "Aurangabad",
        country: "India",
        category: "Heritage Sites",
        geometry: { type: "Point", coordinates: [75.3433, 19.8762] }
    },
    {
        title: "Desert Fort Heritage Home",
        description: "A heritage-inspired stay close to Rajasthan's historic forts.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a" },
        price: 6500,
        location: "Jaisalmer",
        country: "India",
        category: "Heritage Sites",
        geometry: { type: "Point", coordinates: [70.9200, 26.9300] }
    },

    // ================= RESORTS (46-50) =================

    {
        title: "Luxury Poolside Resort",
        description: "Enjoy a premium holiday with swimming pools and relaxing facilities.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d" },
        price: 12000,
        location: "Goa",
        country: "India",
        category: "Resorts",
        geometry: { type: "Point", coordinates: [73.8278, 15.4909] }
    },
    {
        title: "Jungle Safari Resort",
        description: "Experience a nature-inspired holiday near wildlife and forests.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6" },
        price: 8500,
        location: "Ranthambore",
        country: "India",
        category: "Resorts",
        geometry: { type: "Point", coordinates: [76.5026, 26.0173] }
    },
    {
        title: "Luxury Lake Resort",
        description: "Relax in a premium lakeside resort with beautiful scenic views.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d" },
        price: 10500,
        location: "Udaipur",
        country: "India",
        category: "Resorts",
        geometry: { type: "Point", coordinates: [73.7200, 24.5900] }
    },
    {
        title: "Tropical Island Resort",
        description: "Enjoy a luxurious island holiday surrounded by tropical beauty.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1566073771259-6a8506099945" },
        price: 18000,
        location: "Phuket",
        country: "Thailand",
        category: "Resorts",
        geometry: { type: "Point", coordinates: [98.3923, 7.8804] }
    },
    {
        title: "Forest Wellness Resort",
        description: "A relaxing forest resort offering peaceful nature surroundings.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d" },
        price: 9000,
        location: "Coorg",
        country: "India",
        category: "Resorts",
        geometry: { type: "Point", coordinates: [75.7500, 12.3500] }
    }

];

module.exports = { data: sampleListings };

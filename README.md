# Wanderlust

A full-stack property listing web app inspired by Airbnb. Visitors can browse, search and filter stays. Registered users can add listings with photos and maps, and review them.

**Live demo:** https://wanderlust-5wsu.onrender.com/listings
*(Hosted on Render's free plan, so the first visit may take up to a minute.)*

## Features

### Listings
- **Browse:** all listings shown as cards with image, title and price per night in ₹.
- **GST label:** a switch on the listings page shows the "+ 18% GST" note.
- **Details page:** description, price, location, country, owner, map and reviews.
- **Create:** logged-in users add a title, description, category, image, price, country and location.
- **Edit and delete:** only the listing's owner can do this.
- **Image upload:** PNG, JPG and JPEG files, stored on Cloudinary.

### Search and categories
- **Search by location:** case-insensitive, partial matches work.
- **10 categories:** Rooms, Mountains, Castles & Palaces, Hill Stations, Camping, Beaches, Farms, Iconic Cities, Heritage Sites, Resorts.

### Maps
- A location is converted into coordinates with Mapbox geocoding.
- The details page shows a map with a marker and popup.
- Changing a listing's location moves the marker.

### Reviews
- Logged-in users can post a rating (1 to 5) and a comment.
- Only the review's author can delete it.
- Deleting a listing also deletes its reviews.

### Accounts and security
- Sign up, log in and log out with Passport.js (local strategy).
- Passwords are salted and hashed by `passport-local-mongoose`.
- Sessions are stored in MongoDB and last 3 days.
- After logging in, users return to the page they were trying to open.
- Listing and review data is validated on the server with Joi.
- Flash messages confirm actions and report errors.

## Tech stack
|---------------|-----------------------------------------------|
| Layer         | Technology                                    |
|---------------|-----------------------------------------------|
| Runtime       | Node.js 24                                    |
| Server        | Express 5                                     |
| Views         | EJS, ejs-mate, Bootstrap                      |
| Database      | MongoDB Atlas, Mongoose                       |
| Authentication| Passport.js, passport-local-mongoose          |
| Sessions      | express-session, connect-mongo, connect-flash |
| Uploads       | Multer, Cloudinary                            |
| Maps          | Mapbox GL JS, Mapbox SDK                      |
| Validation    | Joi                                           |
| Other         | method-override, dotenv                       |
| Hosting       | Render                                        |
|---------------|-----------------------------------------------|
## Project structure

```
├── app.js              # App setup, middleware, routes, error handling
├── Middleware.js       # Login, ownership and validation checks
├── schema.js           # Joi validation rules
├── cloudConfig.js      # Cloudinary configuration
├── controllers/        # Logic for listings, reviews and users
├── models/             # Listing, Review and User schemas
├── routes/             # URL definitions
├── views/
│   ├── layouts/        # Shared page layout
│   ├── includes/       # Navbar, footer, flash messages
│   ├── listings/       # Index, show, new, edit, error
│   └── users/          # Signup, login
├── public/             # CSS, browser JavaScript, images
├── utils/              # Error class and async wrapper
└── init/               # Sample data and seeding script
```

## How it works

The app follows the **MVC** pattern:

1. A **route** receives the request.
2. **Middleware** checks login, ownership and input.
3. A **controller** runs the logic.
4. A **model** reads or writes MongoDB.
5. A **view** renders the HTML page.

## Routes
|------|----------------|--------------------|-----------|
|Method| Path           | Purpose            | Access    |
|------|----------------|--------------------|-----------|
| GET  | `/listings`    | All listings       | Public    |
| GET  | `/listings/new`| New listing form   | Logged in |
| POST | `/listings`    | Create a listing   | Logged in |
| GET  | `/listings/:id`| Listing details    | Public    |
| GET  | `/listings/:id/edit| Edit form      | Owner     |
| PATCH| `/listings/:id`| Update a listing   | Owner     |
| DELETE| `/listings/:id| Delete a listing   | Owner     |
| POST  | `/listings/:id/reviews| Add a review| Logged in|
| DELETE| `/listings    | Delete a review    | Author    |
|       |  /:id/reviews |                    |           |
|       |  /:reviewId`  |                    |           |
| GET  | `/signup`      | Signup form        | Public    |
| POST | `/signup`      | Create an account  | Public    |
| GET  | `/login`       | Login form         | Public    |
| POST | `/login`       | Log in             | Public    |
| GET  | `/logout`      | Log out            | Public    |
|------|----------------|--------------------|-----------|
## Database models

**Listing:** `title`, `description`, `image { url, filename }`, `price`, `location`, `country`, `category`, `geometry` (GeoJSON point), `owner` (User), `reviews` (Review list)

**Review:** `comment`, `rating`, `createdAt`, `author` (User)

**User:** `email`, plus `username` and the password hash and salt added by the plugin

## Getting started

### Requirements
- Node.js 24
- Accounts for MongoDB Atlas, Cloudinary and Mapbox

### Installation

```bash
git clone https://github.com/Pankaj-Dhangar/Wanderlust.git
cd Wanderlust
npm install
```

### Environment variables

Create a `.env` file in the project root. Never commit it.

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=a_long_random_string
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
MAP_TOKEN=your_mapbox_public_token
```

### Run

```bash
node app.js
```

Open http://localhost:3000/listings

### Add sample data

Sign up in the app first, then run:

```bash
node init/index.js your-username
```

This adds 50 sample listings owned by that user. Titles that already exist are skipped.

## Deployment (Render)

- **Build command:** `npm install`
- **Start command:** `npm start`
- **Environment:** the variables above, plus `NODE_ENV=production`
- **MongoDB Atlas:** allow the host's IP under Network Access

## Future improvements
- Booking system with date selection
- Wishlist
- Privacy and Terms pages
- Pagination
- Automated tests

## Author

**Pankaj Dhangar** · [GitHub](https://github.com/Pankaj-Dhangar)

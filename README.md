# Online Food System (FoodShare)

Food donation platform with **Donor**, **Receiver**, **Volunteer**, **Request Board**, **Impact**, and **Admin** modules.

## Features
- Donor uploads food donation with **name, type, quantity, location, expiry**, and **images**
- Location-based privacy support using **district** + **latitude/longitude**
- Receiver can browse available donations and **claim** them
- Rating/review support for claimed donations
- MongoDB persistence (Mongoose)
- Leaflet map UI (for receiver/donation locations)

## Tech Stack
- Node.js + Express
- EJS + express-ejs-layouts
- MongoDB + Mongoose
- Multer (image uploads)
- Leaflet (maps)

## Screenshots
> Add your screenshots here.

1. **Home page**
2. **Donor donation form (with map/district)**
3. **Receiver donations list (map)**
4. **Admin dashboard**

## Setup & Run

### 1) Install dependencies
```bash
npm install
```

### 2) Configure environment
Create a `.env` file in the project root:
```env
MONGODB_URI=mongodb://localhost:27017/foodDonation
PORT=3000
```

### 3) Start the server
```bash
npm run start
```

Open in browser:
- http://localhost:3000/

## Notes (Important)
- Do **not** commit `.env` or MongoDB `data/` directory.
- Ensure MongoDB is running before starting the app.


# Vibe E-Commerce Cart

A full-stack e-commerce shopping cart application built with React, Node.js/Express, and SQLite.

## Features

- Browse products
- Add/remove items from cart
- View cart and total
- Checkout process
- Responsive design

## Tech Stack

### Frontend
- React
- Material-UI
- React Router
- Axios

### Backend
- Node.js
- Express
- SQLite3
- CORS

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm run dev
   ```

The server will run on http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend will run on http://localhost:3000

## API Endpoints

- `GET /api/products` - Get all products
- `GET /api/cart` - Get cart items and total
- `POST /api/cart` - Add item to cart
- `DELETE /api/cart/:id` - Remove item from cart
- `POST /api/checkout` - Process checkout

## Features

- Browse and search products from local database and Fake Store API
- Add/remove items from shopping cart
- Real-time cart total calculation
- Checkout process with order confirmation
- Responsive design for all screen sizes
- Data persistence using SQLite database
- Error handling and validation
- Clean and modern UI with Material-UI

## Screenshots

To add screenshots to this README, capture the following views:

1. Home page showing product grid
2. Cart page with added items
3. Checkout form
4. Order confirmation modal

## Demo Video Instructions

Create a 1-2 minute demo video showcasing:
1. Browsing products
2. Adding items to cart
3. Removing items from cart
4. Completing checkout process
5. Showing the responsive design

Upload the video as unlisted to YouTube or Loom and add the link here.

## Testing

Backend tests can be run with:
```bash
cd backend
npm test
```

Frontend tests can be run with:
```bash
cd frontend
npm test
```
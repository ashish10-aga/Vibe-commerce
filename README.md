# Vibe Commerce 🛍️

A modern full-stack e-commerce application built with React and Node.js. Features a clean, intuitive interface using Material-UI components and a robust backend API.

## ✨ Features

- **Product Catalog**: Browse through a diverse range of products
- **Shopping Cart**: Add/remove items with real-time cart updates
- **Dynamic Product Details**: View detailed product information in a modal
- **Responsive Design**: Seamless experience across all devices
- **Cart Counter**: Real-time cart item counter in navigation
- **Product Images**: Support for both local and external product images
- **Persistent Storage**: SQLite database for reliable data storage

## 🚀 Tech Stack

### Frontend
- **React 18**: Modern UI library for building user interfaces
- **Material-UI v5**: Comprehensive component library with modern design
- **React Router v6**: Client-side routing with the latest features
- **Context API**: Global state management for cart functionality
- **Axios**: HTTP client for API requests
- **CSS-in-JS**: Emotion for component styling

### Backend
- **Node.js**: Server runtime environment
- **Express**: Web application framework
- **SQLite3**: Lightweight, serverless database
- **CORS**: Cross-origin resource sharing support

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone https://github.com/ashish10-aga/vibe-ecom.git
cd vibe-ecom
```

2. **Install dependencies**
```bash
# Install root dependencies
npm install

# Install both frontend and backend dependencies
npm run install-all
```

3. **Start the application**
```bash
# Start both frontend and backend servers
npm start
```

This will launch:
- Backend server on http://localhost:4000
- Frontend development server on http://localhost:3000

## 📁 Project Structure

```
vibe-ecom/
├── frontend/                 # React frontend application
│   ├── public/              # Static files and images
│   │   ├── images/         # Product images
│   │   └── favicon.png     # Site favicon
│   └── src/                # Source code
│       ├── components/     # React components
│       │   ├── Cart.js
│       │   ├── Navbar.js
│       │   ├── Products.js
│       │   └── ProductModal.js
│       ├── context/       # Global state management
│       │   └── CartContext.js
│       ├── api/          # API integration
│       │   └── index.js
│       ├── theme.js      # Material-UI theme configuration
│       └── App.js        # Main application component
│
└── backend/               # Node.js backend
    ├── server.js         # Express server configuration
    └── ecom.db          # SQLite database file
```

## 🌐 API Endpoints

### Products
- `GET /api/products` - Retrieve all products
- `GET /api/products/:id` - Get specific product details

### Cart
- `GET /api/cart` - Get current cart items
- `POST /api/cart` - Add item to cart
  - Body: `{ productId: number, quantity: number }`
- `DELETE /api/cart/:id` - Remove item from cart

## 🧪 Development

### Frontend Development
- Run frontend only: `cd frontend && npm start`
- Build production: `cd frontend && npm run build`

### Backend Development
- Run backend only: `cd backend && node server.js`
- Development with auto-reload: `cd backend && nodemon server.js`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/YourFeature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/YourFeature`
5. Open a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Material-UI for the excellent component library
- Create React App for the initial project setup
- SQLite for the embedded database solution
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
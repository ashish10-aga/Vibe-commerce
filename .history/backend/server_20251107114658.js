const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(bodyParser.json());

// Security headers
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', "default-src 'self'; connect-src 'self' http://localhost:3000; img-src 'self' data:;");
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

// Database setup
const db = new sqlite3.Database('./ecom.db', (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Initialize database tables
async function initializeDatabase() {
  try {
    // Fetch additional products from Fake Store API
    const response = await fetch('https://fakestoreapi.com/products?limit=5');
    const fakeStoreProducts = await response.json();

    db.serialize(() => {
      // Create products table
      db.run(`CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price REAL NOT NULL,
        description TEXT,
        image TEXT
      )`);

      // Create cart table
    db.run(`CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER,
      quantity INTEGER DEFAULT 1,
      FOREIGN KEY (product_id) REFERENCES products (id)
    )`);

    // Insert sample products if none exist
    db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
      if (err) {
        console.error('Error checking products:', err);
        return;
      }
      
      if (row.count === 0) {
        // Combine local products with Fake Store API products
        const sampleProducts = [
          { name: 'Smartphone', price: 699.99, description: 'Latest model smartphone', image: 'phone.jpg' },
          { name: 'Laptop', price: 999.99, description: 'High-performance laptop', image: 'laptop.jpg' },
          { name: 'Headphones', price: 199.99, description: 'Wireless noise-canceling headphones', image: 'headphones.jpg' },
          { name: 'Smartwatch', price: 299.99, description: 'Fitness tracking smartwatch', image: 'watch.jpg' },
          { name: 'Tablet', price: 499.99, description: '10-inch tablet', image: 'tablet.jpg' },
          ...fakeStoreProducts.map(p => ({
            name: p.title,
            price: p.price,
            description: p.description,
            image: p.image
          }))
        ];

        const stmt = db.prepare('INSERT INTO products (name, price, description, image) VALUES (?, ?, ?, ?)');
        sampleProducts.forEach(product => {
          stmt.run(product.name, product.price, product.description, product.image);
        });
        stmt.finalize();
      }
    });
  });
}

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Vibe Commerce API' });
});

app.get('/api/products', (req, res) => {
  db.all('SELECT * FROM products', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.get('/api/cart', (req, res) => {
  db.all(`
    SELECT cart.id, cart.quantity, products.* 
    FROM cart 
    JOIN products ON cart.product_id = products.id
  `, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    
    const total = rows.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    res.json({ items: rows, total });
  });
});

app.post('/api/cart', (req, res) => {
  const { productId, qty } = req.body;
  
  db.get('SELECT * FROM cart WHERE product_id = ?', [productId], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    if (row) {
      // Update existing cart item
      db.run('UPDATE cart SET quantity = quantity + ? WHERE product_id = ?',
        [qty, productId],
        (err) => {
          if (err) {
            res.status(500).json({ error: err.message });
            return;
          }
          res.json({ message: 'Cart updated successfully' });
        }
      );
    } else {
      // Add new cart item
      db.run('INSERT INTO cart (product_id, quantity) VALUES (?, ?)',
        [productId, qty],
        (err) => {
          if (err) {
            res.status(500).json({ error: err.message });
            return;
          }
          res.json({ message: 'Item added to cart successfully' });
        }
      );
    }
  });
});

app.delete('/api/cart/:id', (req, res) => {
  db.run('DELETE FROM cart WHERE id = ?', [req.params.id], (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: 'Item removed from cart successfully' });
  });
});

app.post('/api/checkout', (req, res) => {
  const { name, email, cartItems } = req.body;
  
  if (!name || !email || !cartItems) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const receipt = {
    orderId: Math.random().toString(36).substr(2, 9),
    timestamp: new Date(),
    customer: { name, email },
    items: cartItems,
    total: cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  };

  // Clear cart after successful checkout
  db.run('DELETE FROM cart', (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(receipt);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
# ShopHub E-commerce Platform

A complete e-commerce website with MongoDB backend integration for storing contact messages and orders.

## 🚀 Features

### Frontend
- **Product Catalog** - 14+ products with real images
- **Shopping Cart** - Add/remove items with quantity control
- **Search & Filter** - Live search with category filtering
- **Sorting** - Price (low/high) and name (A-Z)
- **Checkout Process** - Complete order form with validation
- **Responsive Design** - Mobile, tablet, desktop optimized
- **Modern UI** - Clean, professional interface

### Backend
- **MongoDB Integration** - Store data in MongoDB database
- **RESTful API** - Complete CRUD operations
- **Contact Management** - Store and retrieve contact messages
- **Order Management** - Complete order processing system
- **Admin Dashboard** - Stats and order management
- **Data Validation** - Input validation and error handling

## 📁 Project Structure

```
E-commerce/
├── index.html          # Main frontend file
├── styles.css           # Styling
├── script.js            # Frontend JavaScript
├── server.js            # Backend server
├── package.json         # Node.js dependencies
├── .env                # Environment variables
├── .gitignore          # Git ignore file
└── README.md            # This file
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (installed and running)
- npm or yarn

### 1. Install Dependencies
```bash
npm install
```

### 2. Start MongoDB
```bash
# Make sure MongoDB is running
mongod
```

### 3. Configure Environment
Edit `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/shophub
PORT=5000
```

### 4. Start the Application
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

## 🌐 Access Points

- **Frontend**: http://localhost:5000
- **API Health**: http://localhost:5000/api/health
- **Admin Stats**: http://localhost:5000/api/stats

## 📡 API Endpoints

### Contact Messages
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages (admin)

### Orders
- `POST /api/orders` - Place new order
- `GET /api/orders` - Get all orders (admin)
- `GET /api/orders/:orderId` - Get specific order
- `PATCH /api/orders/:orderId` - Update order status

### Dashboard
- `GET /api/stats` - Get dashboard statistics

## 💾 Database Schema

### Contact Collection
```javascript
{
  name: String (required),
  email: String (required),
  message: String (required),
  date: Date (default: Date.now),
  status: String (default: 'new')
}
```

### Order Collection
```javascript
{
  orderId: String (required, unique),
  date: Date (required),
  customer: {
    fullName: String (required),
    mobile: String (required),
    email: String (required),
    address: String (required)
  },
  items: [{
    id: Number,
    name: String,
    price: Number,
    quantity: Number,
    category: String
  }],
  orderNotes: String,
  subtotal: Number (required),
  deliveryFee: Number (default: 5.00),
  total: Number (required),
  status: String (default: 'pending')
}
```

## 🔧 Development

### Frontend Features
- Real-time search and filtering
- Shopping cart with localStorage
- Form validation
- Toast notifications
- Responsive design
- Image lazy loading

### Backend Features
- Express.js server
- Mongoose ODM
- CORS enabled
- Error handling
- Input validation
- Logging

## 📱 Usage

1. **Browse Products** - View and search products
2. **Add to Cart** - Select items with quantity
3. **Checkout** - Fill delivery details
4. **Place Order** - Submit order to database
5. **Contact** - Send messages stored in MongoDB

## 🔒 Security Features

- Input validation and sanitization
- CORS protection
- Error handling
- Environment variables for sensitive data
- MongoDB connection security

## 📊 Monitoring

- Console logging for all operations
- Health check endpoint
- Error tracking
- Database connection monitoring

## 🚀 Deployment

### Production Setup
1. Set `NODE_ENV=production`
2. Configure production MongoDB URI
3. Use process manager (PM2 recommended)
4. Set up reverse proxy (Nginx)

### Environment Variables
```env
NODE_ENV=production
MONGODB_URI=mongodb://your-production-db/shophub
PORT=5000
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

## 📄 License

MIT License - Free for commercial and personal use

## 🆘 Support

For issues and questions:
- Check console logs
- Verify MongoDB connection
- Ensure all dependencies installed
- Check API endpoints with Postman/curl

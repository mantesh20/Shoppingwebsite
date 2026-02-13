const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

/* =============================
   MIDDLEWARE
============================= */

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Serve frontend files

/* =============================
   DATABASE CONNECTION
============================= */

mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/shophub')
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ MongoDB Error:", err));

/* =============================
   SCHEMAS
============================= */

// Product Schema
const productSchema = new mongoose.Schema({
    name: String,
    category: String,
    price: Number,
    image: String,
    description: String
}, { timestamps: true });

// Contact Schema
const contactSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String
}, { timestamps: true });

// Order Schema
const orderSchema = new mongoose.Schema({
    orderId: String,
    customer: {
        fullName: String,
        email: String,
        mobile: String,
        address: String
    },
    items: [{
        id: Number,
        name: String,
        price: Number,
        quantity: Number
    }],
    total: Number,
    status: { type: String, default: "pending" }
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
const Contact = mongoose.model('Contact', contactSchema);
const Order = mongoose.model('Order', orderSchema);

/* =============================
   ROUTES
============================= */

// Get all products
app.get('/api/products', async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

// Add product
app.post('/api/products', async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
});

// Save contact message
app.post('/api/contact', async (req, res) => {
    const contact = new Contact(req.body);
    await contact.save();
    res.status(201).json({ message: "Contact saved" });
});

// Create order
app.post('/api/orders', async (req, res) => {
    const order = new Order(req.body);
    await order.save();
    res.status(201).json({ message: "Order placed", order });
});

// Get all orders
app.get('/api/orders', async (req, res) => {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
});

/* =============================
   START SERVER
============================= */

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});

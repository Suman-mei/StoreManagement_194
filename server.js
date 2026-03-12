require('dotenv').config(); // 
const express = require('express');
const mongoose = require('mongoose');
const Product = require('./model/Product'); // Sahi path 
const cors = require('cors');

const app = express();
app.use(express.json()); // [cite: 44]
app.use(cors());

mongoose.connect(process.env.MONGO_URI) // [cite: 42]
    .then(() => console.log("Connected to Store Management DB"))
    .catch(err => console.error("DB Error:", err));

// 1. Add Product (POST) 
app.post('/products', async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save(); // [cite: 61]
        res.status(201).json(product); // [cite: 52]
    } catch (err) { res.status(400).json({ error: err.message }); } // [cite: 53]
});

// 2. Get All Products (GET) 
app.get('/products', async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products); // [cite: 50]
    } catch (err) { res.status(500).json({ error: "Server Error" }); } // [cite: 55]
});

// 3. Search by Name (GET) 
app.get('/products/search', async (req, res) => {
    try {
        const { name } = req.query;
        const result = await Product.find({ productName: new RegExp(name, 'i') });
        res.status(200).json(result);
    } catch (err) { res.status(500).json({ error: "Search failed" }); }
});

// 4. Update Product (PUT) 
app.put('/products/:id', async (req, res) => {
    try {
        const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updated);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

// 5. Delete Product (DELETE) 
app.delete('/products/:id', async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Product Deleted" });
    } catch (err) { res.status(500).json({ error: "Delete failed" }); }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server live on http://localhost:${PORT}`));
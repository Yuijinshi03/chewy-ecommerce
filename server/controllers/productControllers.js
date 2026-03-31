// server/controllers/productControllers.js
const {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
} = require('../models/productModel');

const getProducts = async (req, res) => {
    try {
        const products = await getAllProducts();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

const getProduct = async (req, res) => {
    try {
        const product = await getProductById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

const addProduct = async (req, res) => {
    try {
        const { name, description, price, stock, category, colors, sizes } = req.body;
        const image_url = req.file ? `/uploads/${req.file.filename}` : null;

        if (!name || !price) {
            return res.status(400).json({ message: 'Name and price are required' });
        }

        // colors and sizes come in as JSON strings from Postman, so we parse them
        const parsedColors = colors ? JSON.parse(colors) : [];
        const parsedSizes = sizes ? JSON.parse(sizes) : [];

        const product = await createProduct(
            name,
            description,
            price,
            stock,
            image_url,
            category,
            parsedColors,
            parsedSizes
        );
        res.status(201).json({ message: 'Product created!', product });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

const editProduct = async (req, res) => {
    try {
        const { name, description, price, stock, category, colors, sizes } = req.body;
        const image_url = req.file ? `/uploads/${req.file.filename}` : req.body.image_url;

        // colors and sizes come in as JSON strings from Postman, so we parse them
        const parsedColors = colors ? JSON.parse(colors) : [];
        const parsedSizes = sizes ? JSON.parse(sizes) : [];

        const product = await updateProduct(
            req.params.id,
            name,
            description,
            price,
            stock,
            image_url,
            category,
            parsedColors,
            parsedSizes
        );
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json({ message: 'Product updated!', product });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

const removeProduct = async (req, res) => {
    try {
        const product = await deleteProduct(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json({ message: 'Product deleted!', product });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

module.exports = {
    getProducts,
    getProduct,
    addProduct,
    editProduct,
    removeProduct,
};
// server/routes/productRoutes.js
const express = require('express');
const router = express.Router();

const {
    getProducts,
    getProduct,
    addProduct,
    editProduct,
    removeProduct,
} = require('../controllers/productControllers');

const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Public
router.get('/', getProducts);
router.get('/:id', getProduct);

// Protected (need JWT token)
router.post('/', authMiddleware, upload.single('image'), addProduct);
router.put('/:id', authMiddleware, upload.single('image'), editProduct);
router.delete('/:id', authMiddleware, removeProduct);

module.exports = router;
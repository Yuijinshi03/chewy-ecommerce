// server/models/productModel.js
const pool = require('../config/db');

const getAllProducts = async () => {
    const result = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
    return result.rows;
};

const getProductById = async (id) => {
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
    return result.rows[0];
};

const createProduct = async (name, description, price, stock, image_url, category, colors, sizes) => {
    const result = await pool.query(
        `INSERT INTO products (name, description, price, stock, image_url, category, colors, sizes)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
        [name, description, price, stock, image_url, category, colors, sizes]
    );
    return result.rows[0];
};

const updateProduct = async (id, name, description, price, stock, image_url, category, colors, sizes) => {
    const result = await pool.query(
        `UPDATE products
         SET name=$1, description=$2, price=$3, stock=$4, image_url=$5, category=$6, colors=$7, sizes=$8
         WHERE id=$9 RETURNING *`,
        [name, description, price, stock, image_url, category, colors, sizes, id]
    );
    return result.rows[0];
};

const deleteProduct = async (id) => {
    const result = await pool.query(
        'DELETE FROM products WHERE id = $1 RETURNING *',
        [id]
    );
    return result.rows[0];
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
};
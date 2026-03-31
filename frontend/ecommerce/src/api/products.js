// src/api/products.js

const API_BASE = "http://localhost:3000/api/products";

export const getProducts = async () => {
    try {
        const response = await fetch(API_BASE);
        if (!response.ok) throw new Error("Failed to fetch products");
        return await response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
};
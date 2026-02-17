import express from 'express';
import { redisClient } from '../lib/redisClient.js';
import { cacheMiddleware } from './cachingMiddleware.js';
export const app = express();


redisClient.on("error", (err) => console.log("Redis Error", err));
redisClient.on("connect", () => console.log("Redis connected"));


app.get("/products/:productId", cacheMiddleware,async (req, res) => {
    const { productId } = req.params;

    try {
        const response = await fetch(`https://dummyjson.com/products/${productId}`);
        
        const productDetails = await response.json();
        
        console.log('fetched from database')
        await redisClient.set(productId, JSON.stringify(productDetails), {
            EX: 3600 // Cache for 1 hour
        });

        res.json({
            message: 'Product cached successfully',
            data: productDetails
        });
    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
});
app.listen(8080, () => {
    console.log("Server listening on port 8080");
});


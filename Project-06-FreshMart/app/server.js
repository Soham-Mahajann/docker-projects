const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// MIDDLEWARE
// ==========================================

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

// ==========================================
// MYSQL DATABASE CONNECTION
// ==========================================

const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "freshmart",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// ==========================================
// HEALTH CHECK
// ==========================================

app.get("/api/health", async (req, res) => {

    try {

        await db.query("SELECT 1");

        res.json({
            status: "healthy",
            application: "FreshMart",
            database: "connected"
        });

    } catch (error) {

        res.status(503).json({
            status: "unhealthy",
            database: "disconnected"
        });

    }

});

// ==========================================
// GET ALL PRODUCTS
// ==========================================

app.get("/api/products", async (req, res) => {

    try {

        const [products] = await db.query(
            `SELECT id, name, category, price, unit, image_url
             FROM products
             WHERE stock > 0
             ORDER BY id DESC`
        );

        res.json(products);

    } catch (error) {

        console.error("Products error:", error);

        res.status(500).json({
            message: "Unable to retrieve products"
        });

    }

});

// ==========================================
// GET SINGLE PRODUCT
// ==========================================

app.get("/api/products/:id", async (req, res) => {

    try {

        const [products] = await db.query(
            "SELECT id, name, category, price, unit, image_url FROM products WHERE id = ?",
            [req.params.id]
        );

        if (products.length === 0) {

            return res.status(404).json({
                message: "Product not found"
            });

        }

        res.json(products[0]);

    } catch (error) {

        console.error("Product error:", error);

        res.status(500).json({
            message: "Unable to retrieve product"
        });

    }

});

// ==========================================
// PLACE CUSTOMER ORDER
// ==========================================

app.post("/api/orders", async (req, res) => {

    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0 || items.length > 50) {

        return res.status(400).json({
            message: "Please provide valid order items"
        });

    }

    // Validate and combine duplicate product IDs
    const quantities = new Map();

    for (const item of items) {

        if (
            !Number.isSafeInteger(item.product_id) ||
            !Number.isSafeInteger(item.quantity) ||
            item.product_id <= 0 ||
            item.quantity <= 0 ||
            item.quantity > 100
        ) {

            return res.status(400).json({
                message: "Invalid product ID or quantity"
            });

        }

        const newQuantity =
            (quantities.get(item.product_id) || 0) + item.quantity;

        if (newQuantity > 100) {

            return res.status(400).json({
                message: "Maximum quantity per product is 100"
            });

        }

        quantities.set(item.product_id, newQuantity);

    }

    let connection;

    try {

        connection = await db.getConnection();

        await connection.beginTransaction();

        const orderItems = [];
        let totalAmount = 0;

        // Lock and verify each product
        for (const [productId, quantity] of quantities) {

            const [products] = await connection.query(
                `SELECT id, name, price, stock
                 FROM products
                 WHERE id = ?
                 FOR UPDATE`,
                [productId]
            );

            if (products.length === 0) {

                throw new Error(`Product ${productId} not found`);

            }

            const product = products[0];

            if (product.stock < quantity) {

                throw new Error(
                    `Insufficient stock for ${product.name}`
                );

            }

            const price = Number(product.price);
            const subtotal = price * quantity;

            totalAmount += subtotal;

            orderItems.push({
                product_id: product.id,
                quantity,
                price,
                subtotal
            });

        }

        // Insert order
        const [orderResult] = await connection.query(
            `INSERT INTO orders (total_amount, status)
             VALUES (?, ?)`,
            [totalAmount.toFixed(2), "PLACED"]
        );

        const orderId = orderResult.insertId;

        // Insert order items and update inventory
        for (const item of orderItems) {

            await connection.query(
                `INSERT INTO order_items
                 (order_id, product_id, quantity, price, subtotal)
                 VALUES (?, ?, ?, ?, ?)`,
                [
                    orderId,
                    item.product_id,
                    item.quantity,
                    item.price.toFixed(2),
                    item.subtotal.toFixed(2)
                ]
            );

            await connection.query(
                `UPDATE products
                 SET stock = stock - ?
                 WHERE id = ?`,
                [item.quantity, item.product_id]
            );

        }

        await connection.commit();

        res.status(201).json({
            message: "Order placed successfully",
            orderId,
            totalAmount: Number(totalAmount.toFixed(2)),
            status: "PLACED"
        });

    } catch (error) {

        if (connection) {

            await connection.rollback();

        }

        console.error("Order error:", error);

        const clientError =
            error.message.includes("not found") ||
            error.message.includes("Insufficient stock");

        res.status(clientError ? 400 : 500).json({
            message: clientError
                ? error.message
                : "Unable to place order"
        });

    } finally {

        if (connection) {

            connection.release();

        }

    }

});

// ==========================================
// GET ALL ORDERS
// ==========================================

app.get("/api/orders", async (req, res) => {

    try {

        const [orders] = await db.query(
            `SELECT
                o.id AS order_id,
                o.total_amount,
                o.status,
                o.created_at,
                oi.product_id,
                p.name AS product_name,
                oi.quantity,
                oi.price,
                oi.subtotal
             FROM orders o
             JOIN order_items oi ON o.id = oi.order_id
             JOIN products p ON oi.product_id = p.id
             ORDER BY o.id DESC`
        );

        res.json(orders);

    } catch (error) {

        console.error("Orders error:", error);

        res.status(500).json({
            message: "Unable to retrieve orders"
        });

    }

});

// ==========================================
// START SERVER
// ==========================================

app.listen(PORT, "0.0.0.0", () => {

    console.log("----------------------------------");
    console.log("       FRESHMART SERVER");
    console.log("----------------------------------");
    console.log(`Server running on port ${PORT}`);
    console.log("Frontend: Ready");
    console.log("Database: MySQL configuration loaded");
    console.log("----------------------------------");

});

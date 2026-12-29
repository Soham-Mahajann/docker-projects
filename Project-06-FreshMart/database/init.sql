
CREATE DATABASE IF NOT EXISTS freshmart;

USE freshmart;

-- 1. Products table
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    unit VARCHAR(50) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CHECK (price >= 0),
    CHECK (stock >= 0)
);

-- 2. Orders table
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    total_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(30) DEFAULT 'PLACED',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CHECK (total_amount >= 0)
);

-- 3. Order items table
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,

    FOREIGN KEY (order_id)
        REFERENCES orders(id)
        ON DELETE CASCADE,

    FOREIGN KEY (product_id)
        REFERENCES products(id),

    CHECK (quantity > 0),
    CHECK (price >= 0),
    CHECK (subtotal >= 0)
);

-- 4. Insert sample products
INSERT INTO products
(name, category, price, unit, stock, image_url)
VALUES
('Fresh Tomatoes', 'Vegetables', 30.00, '500 g', 100,
 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500'),

('Red Onions', 'Vegetables', 40.00, '1 kg', 100,
 'https://images.unsplash.com/photo-1508747703725-719777637510?w=500'),

('Potatoes', 'Vegetables', 35.00, '1 kg', 100,
 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500'),

('Fresh Spinach', 'Vegetables', 25.00, '1 bunch', 80,
 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500'),

('Green Capsicum', 'Vegetables', 45.00, '500 g', 60,
 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500'),

('Fresh Bananas', 'Fruits', 40.00, '6 pieces', 100,
 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500'),

('Red Apples', 'Fruits', 120.00, '1 kg', 70,
 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500'),

('Fresh Oranges', 'Fruits', 80.00, '1 kg', 70,
 'https://images.unsplash.com/photo-1547514701-42782101795e?w=500'),

('Green Grapes', 'Fruits', 90.00, '500 g', 60,
 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=500'),

('Basmati Rice', 'Groceries', 90.00, '1 kg', 100,
 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500'),

('Wheat Flour Atta', 'Groceries', 55.00, '1 kg', 100,
 'https://images.unsplash.com/photo-1627485937980-221c88ac04f9?w=500'),

('Toor Dal', 'Groceries', 140.00, '1 kg', 80,
 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=500'),

('Cooking Oil', 'Groceries', 160.00, '1 litre', 80,
 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500'),

('Sugar', 'Groceries', 45.00, '1 kg', 100,
 'https://images.unsplash.com/photo-1581441363689-1f3c3c414635?w=500'),

('Fresh Milk', 'Dairy', 30.00, '500 ml', 100,
 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500'),

('Paneer', 'Dairy', 90.00, '200 g', 50,
 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500'),

('Butter', 'Dairy', 60.00, '100 g', 50,
 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=500'),

('White Bread', 'Bakery', 40.00, '1 loaf', 50,
 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500'),

('Croissants', 'Bakery', 80.00, '2 pieces', 40,
 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500'),

('Dishwashing Liquid', 'Household', 99.00, '500 ml', 40,
 'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=500');

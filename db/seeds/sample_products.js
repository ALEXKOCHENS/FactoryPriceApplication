const pool = require('../../src/config/database');

async function seedSampleProducts() {
    const client = await pool.connect();
    
    try {
        await client.query('BEGIN');
        
        const products = [
            {
                name: 'Smart Watch Series 5',
                description: 'Advanced smartwatch with health monitoring',
                price: 1120000,
                image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
                category: 'Electronics',
                stock_quantity: 50
            },
            {
                name: 'Wireless Headphones',
                description: 'Premium noise-cancelling headphones',
                price: 750000,
                image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
                category: 'Electronics',
                stock_quantity: 30
            },
            {
                name: 'Smart Speaker',
                description: 'Voice-controlled smart speaker',
                price: 560000,
                image_url: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=400&h=400&fit=crop',
                category: 'Electronics',
                stock_quantity: 25
            },
            {
                name: 'Laptop Stand',
                description: 'Adjustable aluminum laptop stand',
                price: 100000,
                image_url: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
                category: 'Accessories',
                stock_quantity: 40
            },
            {
                name: 'Phone Case',
                description: 'Protective phone case with wireless charging',
                price: 95000,
                image_url: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop',
                category: 'Accessories',
                stock_quantity: 100
            }
        ];

        for (const product of products) {
            await client.query(`
                INSERT INTO products (name, description, price, image_url, category, stock_quantity)
                VALUES ($1, $2, $3, $4, $5, $6)
                ON CONFLICT (name) DO NOTHING
            `, [product.name, product.description, product.price, product.image_url, product.category, product.stock_quantity]);
        }

        await client.query('COMMIT');
        console.log('Sample products seeded successfully!');
        
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Error seeding sample products:', error);
        throw error;
    } finally {
        client.release();
    }
}

if (require.main === module) {
    seedSampleProducts()
        .then(() => {
            console.log('Product seeding completed');
            process.exit(0);
        })
        .catch((error) => {
            console.error('Product seeding failed:', error);
            process.exit(1);
        });
}

module.exports = { seedSampleProducts };
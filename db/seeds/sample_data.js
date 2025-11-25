const pool = require('../../src/config/database');

async function seedSampleData() {
    const client = await pool.connect();
    
    try {
        await client.query('BEGIN');
        
        // Insert sample users (buyers and sellers)
        const userInserts = [
            // Buyers
            {
                first_name: 'John',
                last_name: 'Doe',
                email: 'john.doe@example.com',
                role: 'buyer',
                status: 'active'
            },
            {
                first_name: 'Jane',
                last_name: 'Smith',
                email: 'jane.smith@example.com',
                role: 'buyer',
                status: 'active'
            },
            {
                first_name: 'Mike',
                last_name: 'Johnson',
                email: 'mike.johnson@example.com',
                role: 'buyer',
                status: 'active'
            },
            // Sellers
            {
                first_name: 'Sarah',
                last_name: 'Wilson',
                email: 'sarah.wilson@example.com',
                role: 'seller',
                status: 'active'
            },
            {
                first_name: 'David',
                last_name: 'Brown',
                email: 'david.brown@example.com',
                role: 'seller',
                status: 'active'
            }
        ];

        const userIds = [];
        for (const user of userInserts) {
            const result = await client.query(`
                INSERT INTO users (first_name, last_name, email, role, status, created_at)
                VALUES ($1, $2, $3, $4, $5, NOW() - INTERVAL '${Math.floor(Math.random() * 30)} days')
                RETURNING id
            `, [user.first_name, user.last_name, user.email, user.role, user.status]);
            userIds.push(result.rows[0].id);
        }

        // Insert sample orders
        const orderInserts = [
            {
                user_id: userIds[0], // John Doe
                total_amount: 150000,
                status: 'completed',
                payment_status: 'paid',
                payment_method: 'mobile_money'
            },
            {
                user_id: userIds[1], // Jane Smith
                total_amount: 75000,
                status: 'completed',
                payment_status: 'paid',
                payment_method: 'credit_card'
            },
            {
                user_id: userIds[2], // Mike Johnson
                total_amount: 200000,
                status: 'processing',
                payment_status: 'paid',
                payment_method: 'bank_transfer'
            },
            {
                user_id: userIds[0], // John Doe
                total_amount: 95000,
                status: 'completed',
                payment_status: 'paid',
                payment_method: 'mobile_money'
            },
            {
                user_id: userIds[1], // Jane Smith
                total_amount: 180000,
                status: 'delivered',
                payment_status: 'paid',
                payment_method: 'credit_card'
            }
        ];

        const orderIds = [];
        for (const order of orderInserts) {
            const result = await client.query(`
                INSERT INTO orders (user_id, total_amount, status, payment_status, payment_method, created_at)
                VALUES ($1, $2, $3, $4, $5, NOW() - INTERVAL '${Math.floor(Math.random() * 15)} days')
                RETURNING id
            `, [order.user_id, order.total_amount, order.status, order.payment_status, order.payment_method]);
            orderIds.push(result.rows[0].id);
        }

        // Insert sample order items
        const orderItemInserts = [
            // Order 1 items
            {
                order_id: orderIds[0],
                product_name: 'Smart Watch Series 5',
                quantity: 1,
                unit_price: 150000,
                total_price: 150000
            },
            // Order 2 items
            {
                order_id: orderIds[1],
                product_name: 'Wireless Headphones',
                quantity: 1,
                unit_price: 75000,
                total_price: 75000
            },
            // Order 3 items
            {
                order_id: orderIds[2],
                product_name: 'Laptop Stand',
                quantity: 2,
                unit_price: 100000,
                total_price: 200000
            },
            // Order 4 items
            {
                order_id: orderIds[3],
                product_name: 'Phone Case',
                quantity: 1,
                unit_price: 95000,
                total_price: 95000
            },
            // Order 5 items
            {
                order_id: orderIds[4],
                product_name: 'Bluetooth Speaker',
                quantity: 3,
                unit_price: 60000,
                total_price: 180000
            }
        ];

        for (const item of orderItemInserts) {
            await client.query(`
                INSERT INTO order_items (order_id, product_name, quantity, unit_price, total_price, created_at)
                VALUES ($1, $2, $3, $4, $5, NOW() - INTERVAL '${Math.floor(Math.random() * 15)} days')
            `, [item.order_id, item.product_name, item.quantity, item.unit_price, item.total_price]);
        }

        await client.query('COMMIT');
        console.log('Sample data seeded successfully!');
        
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Error seeding sample data:', error);
        throw error;
    } finally {
        client.release();
    }
}

// Run if called directly
if (require.main === module) {
    seedSampleData()
        .then(() => {
            console.log('Seeding completed');
            process.exit(0);
        })
        .catch((error) => {
            console.error('Seeding failed:', error);
            process.exit(1);
        });
}

module.exports = { seedSampleData };
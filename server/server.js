
const dotenv = require('dotenv');
dotenv.config();
const dbconnection = require('./my-db');

const express = require('express');
const cookiesParser = require('cookie-parser');
const cors = require('cors');
const authRouters = require('./routes/auth/auth-routes');
const adminProductRoutes = require('./routes/admin/products-routes');
const shopRoutes = require('./routes/shop/shop-routes');
const cartRoutes = require('./routes/shop/cart-routes');


// const dotenv = require('dotenv');
// dotenv.config();

const app = express()

app.use(
    cors({
        origin: (origin, callback) => {
            // allow non-browser tools and same-origin requests with no Origin header
            if (!origin) return callback(null, true);
            const isLocalhostOrigin = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin);
            if (isLocalhostOrigin) return callback(null, true);
            return callback(new Error('Not allowed by CORS'));
        },
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        allowedHeaders :[

            "Content-Type",
            "Authorization",
            "Cache-Control",
            'Expires',
            'Pragma'
        ] , credentials: true

    }) 
)
app.use(cookiesParser());

app.use(express.json());


// API Routes

app.use('/api/auth', authRouters );
app.use('/api/admin/products', adminProductRoutes);
app.use('/api/shop/products', shopRoutes);

app.use('/api/shop/cart', cartRoutes);


const startServer = async () => {
    try {
        await dbconnection();

        const PORT = process.env.PORT || 5000;
        app.listen(PORT, ()=>{
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (err) {
        console.error('Server startup aborted because MongoDB is not available.');
        process.exit(1);
    }
};

startServer();
